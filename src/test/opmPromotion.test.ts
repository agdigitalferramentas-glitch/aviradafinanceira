import { describe, expect, it } from "vitest";
import { opmCheckoutUrl, opmPromotion } from "@/lib/opmPromotion";

describe("Operação Musa Christmas promotion", () => {
  it("sends NATALDANIU to the existing checkout", () => {
    const checkout = new URL(opmCheckoutUrl);
    expect(checkout.origin + checkout.pathname).toBe("https://pay.kiwify.com.br/Obco7Sa");
    expect(checkout.searchParams.get("coupon")).toBe("NATALDANIU");
  });

  it("sets the campaign deadline to December 31 at 23:59", () => {
    expect(opmPromotion.validUntil).toEqual({ day: 31, month: 12, hour: 23, minute: 59 });
  });
});