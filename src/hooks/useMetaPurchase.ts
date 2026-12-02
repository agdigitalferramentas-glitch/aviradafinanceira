import { useEffect, useRef } from "react";

declare global {
  interface Window {
    fbq?: (command: "track", event: "Purchase", parameters: { currency: "BRL"; value: number }) => void;
  }
}

export function useMetaPurchase(value: number) {
  const sent = useRef(false);

  useEffect(() => {
    const send = () => {
      if (sent.current) return true;
      if (typeof window.fbq !== "function") return false;
      window.fbq("track", "Purchase", { currency: "BRL", value });
      sent.current = true;
      return true;
    };

    if (send()) return;

    // The existing Tag Manager loads the Meta pixel asynchronously.
    const interval = window.setInterval(() => {
      if (send()) {
        window.clearInterval(interval);
        window.clearTimeout(timeout);
      }
    }, 250);
    const timeout = window.setTimeout(() => window.clearInterval(interval), 30_000);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(timeout);
    };
  }, [value]);
}