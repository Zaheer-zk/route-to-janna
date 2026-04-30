"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { LogIn } from "lucide-react";
import { signIn } from "next-auth/react";
import { FormEvent, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field-error";
import { Input } from "@/components/ui/input";

export function LoginForm({
  callbackUrl = "/post-login",
  forgotPasswordHref = "/forgot-password",
  registerHref = "/register",
  submitLabel = "Login",
}: {
  callbackUrl?: string;
  forgotPasswordHref?: string;
  registerHref?: string;
  submitLabel?: string;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{
    email?: string[];
    password?: string[];
  }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submittingRef = useRef(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (submittingRef.current) {
      return;
    }

    submittingRef.current = true;
    setError("");
    setFieldErrors({});
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");
    const nextUrl = searchParams.get("callbackUrl") ?? callbackUrl;

    const nextFieldErrors = {
      email: !email.includes("@") ? ["Enter a valid email address."] : undefined,
      password:
        password.length < 8 ? ["Password must be at least 8 characters."] : undefined,
    };

    if (nextFieldErrors.email || nextFieldErrors.password) {
      setFieldErrors(nextFieldErrors);
      submittingRef.current = false;
      setIsSubmitting(false);
      return;
    }

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
        callbackUrl: nextUrl,
      });

      if (!result?.ok) {
        setError("Invalid email or password.");
        submittingRef.current = false;
        setIsSubmitting(false);
        return;
      }

      router.push(result.url ?? nextUrl);
      router.refresh();
    } catch {
      setError("Login failed. Please try again.");
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  }

  return (
    <form className="space-y-5" method="post" noValidate onSubmit={onSubmit}>
      <div className="space-y-2">
        <label className="text-sm font-medium" htmlFor="email">
          Email address
        </label>
        <Input
          autoComplete="email"
          id="email"
          name="email"
          placeholder="student@example.com"
          required
          type="email"
        />
        <FieldError errors={fieldErrors.email} />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between gap-3">
          <label className="text-sm font-medium" htmlFor="password">
            Password
          </label>
          <Link
            className="text-sm font-medium text-primary hover:underline"
            href={forgotPasswordHref}
          >
            Forgot password?
          </Link>
        </div>
        <Input
          autoComplete="current-password"
          id="password"
          minLength={8}
          name="password"
          placeholder="Enter your password"
          required
          type="password"
        />
        <FieldError errors={fieldErrors.password} />
      </div>

      {error ? (
        <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      ) : null}

      <Button className="w-full" disabled={isSubmitting} type="submit">
        <LogIn className="size-4" />
        {isSubmitting ? "Logging in..." : submitLabel}
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        New student?{" "}
        <Link className="font-medium text-primary hover:underline" href={registerHref}>
          Create an account
        </Link>
      </p>
    </form>
  );
}
