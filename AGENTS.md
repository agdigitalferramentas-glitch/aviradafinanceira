# Project architecture

- Keep the OPM campaign coupon, checkout URL, and advertised deadline in `src/lib/opmPromotion.ts` so the checkout and offer card use the same campaign values.
- Use `appendTrackingParams` with the router's current search in every checkout CTA so both landing pages forward attribution, retain repeated values, and preserve the configured coupon.