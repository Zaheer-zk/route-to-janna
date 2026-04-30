"use client";

import { Laptop, Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";

import { useAppTheme } from "@/components/providers/theme-provider";
import { cn } from "@/lib/utils";

const themes: Array<{
  value: "light" | "dark" | "system";
  label: string;
  icon: typeof Sun;
}> = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Laptop },
];

export function ThemeSwitcher() {
  const { setTheme, theme } = useAppTheme();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  if (!mounted) {
    return (
      <div
        aria-hidden="true"
        className="flex h-10 w-[126px] items-center rounded-md border border-border bg-card/80 p-1 shadow-sm"
      >
        <span className="size-8 rounded-sm bg-muted" />
        <span className="size-8 rounded-sm bg-muted" />
        <span className="size-8 rounded-sm bg-muted" />
      </div>
    );
  }

  return (
    <div
      aria-label="Theme switcher"
      className="flex h-10 items-center rounded-md border border-border bg-card/80 p-1 shadow-sm"
      role="group"
      suppressHydrationWarning
    >
      {themes.map((item) => {
        const Icon = item.icon;
        const isActive = theme === item.value;

        return (
          <button
            aria-label={`Use ${item.label} theme`}
            className={cn(
              "flex size-8 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-surface hover:text-foreground",
              isActive && "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground",
            )}
            key={item.value}
            onClick={() => setTheme(item.value)}
            title={item.label}
            type="button"
          >
            <Icon className="size-4" />
          </button>
        );
      })}
    </div>
  );
}
