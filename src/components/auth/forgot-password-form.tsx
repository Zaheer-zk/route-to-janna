"use client";

import { FormEvent, useState } from "react";

import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field-error";
import { Input } from "@/components/ui/input";

export function ForgotPasswordForm() {
  const [emailError, setEmailError] = useState<string[]>();
  const [message, setMessage] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setEmailError(undefined);
    setMessage("");

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "");

    if (!email.includes("@")) {
      setEmailError(["Enter a valid email address."]);
      return;
    }

    setMessage("Password reset is not enabled yet. Contact an administrator.");
  }

  return (
    <form className="max-w-md space-y-4" noValidate onSubmit={onSubmit}>
      <div className="space-y-2">
        <Input name="email" placeholder="Email" required type="email" />
        <FieldError errors={emailError} />
      </div>
      {message ? (
        <p className="rounded-md border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-700">
          {message}
        </p>
      ) : null}
      <Button type="submit">Send reset link</Button>
    </form>
  );
}
