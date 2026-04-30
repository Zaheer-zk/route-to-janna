"use client";

import { Download } from "lucide-react";

import { Button } from "@/components/ui/button";

export function CertificateDownloadButton() {
  return (
    <Button onClick={() => window.print()} type="button">
      <Download className="size-4" />
      Download / Print PDF
    </Button>
  );
}
