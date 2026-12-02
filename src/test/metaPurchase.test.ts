import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useMetaPurchase } from "@/hooks/useMetaPurchase";

afterEach(() => {
  delete window.fbq;
  vi.useRealTimers();
});

describe("Meta Purchase on OPM confirmation", () => {
  it("sends Purchase with BRL 897 only once per page mount", () => {
    const pixel = vi.fn();
    window.fbq = pixel;
    const { rerender, unmount } = renderHook(() => useMetaPurchase(897));
    rerender();
    expect(pixel).toHaveBeenCalledExactlyOnceWith("track", "Purchase", { currency: "BRL", value: 897 });
    unmount();
  });

  it("waits for the existing Meta pixel to load before sending the purchase", () => {
    vi.useFakeTimers();
    const pixel = vi.fn();
    const { unmount } = renderHook(() => useMetaPurchase(897));
    act(() => vi.advanceTimersByTime(500));
    window.fbq = pixel;
    act(() => vi.advanceTimersByTime(1000));
    expect(pixel).toHaveBeenCalledExactlyOnceWith("track", "Purchase", { currency: "BRL", value: 897 });
    unmount();
  });

  it("does not send a purchase after leaving the confirmation page", () => {
    vi.useFakeTimers();
    const pixel = vi.fn();
    const { unmount } = renderHook(() => useMetaPurchase(897));
    unmount();
    window.fbq = pixel;
    act(() => vi.advanceTimersByTime(1000));
    expect(pixel).not.toHaveBeenCalled();
  });
});