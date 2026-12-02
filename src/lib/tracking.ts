/**
 * Appends all current URL query params to a destination URL.
 * Current URL params take precedence, except for a destination's configured coupon.
 * Repeated parameters are preserved without accumulating duplicates.
 * Safe for SSR (returns original href if window is unavailable).
 */
export const appendTrackingParams = (href: string, search?: string): string => {
  if (typeof window === "undefined") return href;
  if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return href;
  }

  const currentParams = new URLSearchParams(search ?? window.location.search);
  if ([...currentParams.keys()].length === 0) return href;

  try {
    // Resolve relative URLs against current origin so URL() doesn't throw
    const url = new URL(href, window.location.origin);
    for (const key of new Set(currentParams.keys())) {
      if (key.toLowerCase() === "coupon" && url.searchParams.has("coupon")) continue;
      url.searchParams.delete(key);
      for (const value of currentParams.getAll(key)) {
        url.searchParams.append(key, value);
      }
    }
    // Preserve original format for same-origin relative links
    if (href.startsWith("/") || !href.includes("://")) {
      return url.pathname + url.search + url.hash;
    }
    return url.toString();
  } catch {
    return href;
  }
};
