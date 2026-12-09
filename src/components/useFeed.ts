"use client";

import { useEffect, useState } from "react";

export function useFeed<T>(url: string) {
  const [data, setData] = useState<T | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    let busy = false;
    let lastAttempt = 0;
    const refresh = async () => {
      if (document.hidden || busy || Date.now() - lastAttempt < 30_000) return;
      busy = true;
      lastAttempt = Date.now();
      try {
        const response = await fetch(url, { signal: controller.signal, cache: "no-store" });
        if (!response.ok) throw new Error("Feed unavailable");
        const result: T = await response.json();
        if (!controller.signal.aborted) {
          setData(result);
          setFailed(false);
        }
      } catch {
        if (!controller.signal.aborted) setFailed(true);
      } finally {
        busy = false;
      }
    };
    void refresh();
    const timer = window.setInterval(refresh, 300_000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      controller.abort();
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [url]);
  return { data, failed };
}
