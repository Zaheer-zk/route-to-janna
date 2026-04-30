import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <main className="flex flex-1 items-center justify-center px-6 py-24">
      <div
        aria-live="polite"
        className="flex items-center gap-3 rounded-full border border-border bg-card px-5 py-3 text-sm font-medium text-muted-foreground shadow-sm"
        role="status"
      >
        <Loader2 className="size-4 animate-spin text-primary" />
        Loading page...
      </div>
    </main>
  );
}
