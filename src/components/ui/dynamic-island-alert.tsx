"use client";

import { AlertCircle, CheckCircle2, X } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

import { cn } from "@/lib/utils";

export function DynamicIslandAlert({
  message,
  token,
  type = "error",
}: {
  message?: string;
  token?: unknown;
  type?: "error" | "success";
}) {
  const alertToken = token ?? message;
  const [dismissedToken, setDismissedToken] = useState<unknown>();

  useEffect(() => {
    if (!message) {
      return;
    }

    const timer = window.setTimeout(() => setDismissedToken(alertToken), 5200);

    return () => window.clearTimeout(timer);
  }, [alertToken, message]);

  if (!message || Object.is(dismissedToken, alertToken)) {
    return null;
  }

  const Icon = type === "error" ? AlertCircle : CheckCircle2;

  const island = (
    <div className="dynamic-island-root dynamic-island-enter">
      <div
        className={cn(
          "flex items-center gap-3 rounded-full border px-4 py-3 shadow-[0_24px_70px_rgb(0_0_0/0.24)] backdrop-blur-xl",
          type === "error"
            ? "border-red-200/70 bg-red-950/92 text-red-50"
            : "border-green-200/70 bg-green-950/92 text-green-50",
        )}
        role="alert"
      >
        <span
          className={cn(
            "flex size-9 shrink-0 items-center justify-center rounded-full",
            type === "error" ? "bg-red-500/22" : "bg-green-500/22",
          )}
        >
          <Icon className="size-5" />
        </span>
        <p className="min-w-0 flex-1 text-sm font-medium">{message}</p>
        <button
          aria-label="Dismiss alert"
          className="flex size-8 shrink-0 items-center justify-center rounded-full hover:bg-white/10"
          onClick={() => setDismissedToken(alertToken)}
          type="button"
        >
          <X className="size-4" />
        </button>
      </div>
    </div>
  );

  if (typeof document === "undefined") {
    return null;
  }

  return createPortal(island, document.body);
}
