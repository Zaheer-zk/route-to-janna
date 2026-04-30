"use client";

import { Loader2 } from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";
import { createPortal } from "react-dom";

export function ApiLoadingProvider({ children }: { children: ReactNode }) {
  const [pendingRequests, setPendingRequests] = useState(0);

  useEffect(() => {
    const originalFetch = window.fetch;

    const trackedFetch: typeof window.fetch = async (...args) => {
      setPendingRequests((count) => count + 1);

      try {
        return await originalFetch(...args);
      } finally {
        setPendingRequests((count) => Math.max(0, count - 1));
      }
    };

    window.fetch = trackedFetch;

    return () => {
      if (window.fetch === trackedFetch) {
        window.fetch = originalFetch;
      }
    };
  }, []);

  const loadingIsland =
    pendingRequests > 0 && typeof document !== "undefined"
      ? createPortal(
        <div
          aria-live="polite"
          className="dynamic-island-root dynamic-island-enter"
          role="status"
        >
          <div className="flex items-center justify-center gap-3 rounded-full border border-border/80 bg-card/92 px-4 py-3 text-sm font-medium text-foreground shadow-[0_24px_70px_rgb(0_0_0/0.22)] backdrop-blur-xl">
            <span className="flex size-8 items-center justify-center rounded-full bg-primary/12 text-primary">
              <Loader2 className="size-4 animate-spin" />
            </span>
            Processing request...
          </div>
        </div>,
        document.body,
      )
      : null;

  return (
    <>
      {children}
      {loadingIsland}
    </>
  );
}
