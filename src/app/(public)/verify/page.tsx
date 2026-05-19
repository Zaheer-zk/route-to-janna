"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { BadgeCheck, Search } from "lucide-react";

import { BackButton } from "@/components/ui/back-button";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function VerifyPage() {
  const router = useRouter();
  const [certificateId, setCertificateId] = useState("");

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const trimmed = certificateId.trim();

    if (trimmed) {
      router.push(`/verify/${encodeURIComponent(trimmed)}`);
    }
  }

  return (
    <main className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-6 py-16">
      <div className="mb-6 w-full">
        <BackButton />
      </div>
      <div className="mb-6 flex size-16 items-center justify-center rounded-full bg-primary/10">
        <BadgeCheck className="size-8 text-primary" />
      </div>

      <h1 className="text-center text-3xl font-semibold tracking-tight">
        Certificate Verification
      </h1>
      <p className="mt-3 max-w-md text-center text-muted-foreground">
        Enter the certificate ID printed on your certificate to verify its
        authenticity. Certificate IDs start with <strong>RTJ-</strong>.
      </p>

      <Card className="mt-8 w-full">
        <CardHeader>
          <CardTitle>Verify a Certificate</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="flex gap-3" onSubmit={handleSubmit}>
            <Input
              autoFocus
              id="certificateId"
              name="certificateId"
              onChange={(event) => setCertificateId(event.target.value)}
              placeholder="e.g. RTJ-ABC12-XYZ45-M1A2B"
              required
              value={certificateId}
            />
            <Button disabled={!certificateId.trim()} type="submit">
              <Search className="size-4" />
              Verify
            </Button>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}
