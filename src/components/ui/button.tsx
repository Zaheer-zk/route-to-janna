import { Slot } from "@radix-ui/react-slot";
import { type ButtonHTMLAttributes, type ReactNode } from "react";

import { cn } from "@/lib/utils";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  asChild?: boolean;
  children: ReactNode;
  variant?: "default" | "outline" | "ghost";
};

export function Button({
  asChild,
  children,
  className,
  variant = "default",
  ...props
}: ButtonProps) {
  const Component = asChild ? Slot : "button";

  return (
    <Component
      className={cn(
        "inline-flex h-11 items-center justify-center gap-2 rounded-md px-5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:pointer-events-none disabled:opacity-50",
        variant === "default" &&
          "bg-primary text-primary-foreground shadow-[0_14px_30px_rgb(17_98_79/0.22)] hover:bg-[#0d4f40]",
        variant === "outline" &&
          "border border-border bg-card/80 text-foreground shadow-sm hover:bg-surface",
        variant === "ghost" && "text-foreground hover:bg-surface",
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
