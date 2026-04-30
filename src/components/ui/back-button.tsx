"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";

export function BackButton({
  fallbackHref = "/",
  label = "Back",
  variant = "ghost",
}: {
  fallbackHref?: string;
  label?: string;
  variant?: "default" | "outline" | "ghost";
}) {
  const router = useRouter();

  function onClick() {
    if (window.history.length > 1) {
      router.back();
      return;
    }

    router.push(fallbackHref);
  }

  return (
    <Button onClick={onClick} type="button" variant={variant}>
      <ArrowLeft className="size-4" />
      {label}
    </Button>
  );
}
