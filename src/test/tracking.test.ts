import { describe, expect, it } from "vitest";
import { appendTrackingParams } from "@/lib/tracking";
import { opmCheckoutUrl } from "@/lib/opmPromotion";

describe("Checkout attribution", () => {
  it("forwards every UTM, including custom and repeated UTMs, with original values", () => {
    const search = "?utm_source=meta&utm_medium=paid&utm_campaign=Natal%202026&utm_term=finan%C3%A7as&utm_content=card%2B1&utm_id=123&utm_custom=a&utm_custom=b";
    const incoming = new URLSearchParams(search);
    const checkout = new URL(appendTrackingParams(opmCheckoutUrl, search));
    for (const key of new Set(incoming.keys())) {
      expect(checkout.searchParams.getAll(key)).toEqual(incoming.getAll(key));
    }
    expect(checkout.searchParams.getAll("utm_custom")).toEqual(["a", "b"]);
  });

  it.each(["src", "sck", "SRC", "SCK"])("forwards %s without changing its value", (key) => {
    const checkout = new URL(appendTrackingParams(opmCheckoutUrl, `?${key}=Natal%2B2026%7CAd01`));
    expect(checkout.searchParams.get(key)).toBe("Natal+2026|Ad01");
  });

  it("keeps the configured Christmas coupon despite an incoming coupon", () => {
    const checkout = new URL(appendTrackingParams(opmCheckoutUrl, "?coupon=OLD&utm_source=meta"));
    expect(checkout.searchParams.get("coupon")).toBe("NATALDANIU");
    expect(checkout.searchParams.get("utm_source")).toBe("meta");
  });

  it("keeps in-page CTA anchors unchanged", () => {
    expect(appendTrackingParams("#garantir-vaga", "?src=meta&sck=ad01")).toBe("#garantir-vaga");
  });

  it("does not accumulate tracking parameters when applied again", () => {
    const once = appendTrackingParams(opmCheckoutUrl, "?utm_source=meta&sck=ad01");
    expect(appendTrackingParams(once, "?utm_source=meta&sck=ad01")).toBe(once);
  });
});