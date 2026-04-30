"use client";

import { useCallback, useState } from "react";
import { Download, Loader2, Printer } from "lucide-react";

import { Button } from "@/components/ui/button";

export function CertificateDownloadButton({
  certificateId,
}: {
  certificateId: string;
}) {
  const [downloading, setDownloading] = useState(false);

  const handleDownload = useCallback(async () => {
    setDownloading(true);

    try {
      const response = await fetch(
        `/api/certificates/${encodeURIComponent(certificateId)}/pdf`,
      );

      if (!response.ok) {
        throw new Error("Failed to generate PDF");
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${certificateId}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("PDF download failed:", error);
      // Fall back to browser print
      window.print();
    } finally {
      setDownloading(false);
    }
  }, [certificateId]);

  return (
    <div className="flex gap-2">
      <Button disabled={downloading} onClick={handleDownload} type="button">
        {downloading ? (
          <Loader2 className="size-4 animate-spin" />
        ) : (
          <Download className="size-4" />
        )}
        {downloading ? "Generating PDF..." : "Download PDF"}
      </Button>
      <Button onClick={() => window.print()} type="button" variant="outline">
        <Printer className="size-4" />
        Print
      </Button>
    </div>
  );
}
