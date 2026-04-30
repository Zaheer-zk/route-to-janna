"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { UserPlus } from "lucide-react";
import { signIn } from "next-auth/react";
import { FormEvent, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field-error";
import { Input } from "@/components/ui/input";

export function RegisterForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{
    confirmPassword?: string[];
    email?: string[];
    name?: string[];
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
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? ""),
      confirmPassword: String(formData.get("confirmPassword") ?? ""),
    };

    const nextFieldErrors = {
      name:
        payload.name.trim().length < 2
          ? ["Full name must be at least 2 characters."]
          : undefined,
      email: !payload.email.includes("@")
        ? ["Enter a valid email address."]
        : undefined,
      password:
        payload.password.length < 8
          ? ["Password must be at least 8 characters."]
          : undefined,
      confirmPassword:
        payload.confirmPassword !== payload.password
          ? ["Passwords do not match."]
          : undefined,
    };

    if (
      nextFieldErrors.name ||
      nextFieldErrors.email ||
      nextFieldErrors.password ||
      nextFieldErrors.confirmPassword
    ) {
      setFieldErrors(nextFieldErrors);
      submittingRef.current = false;
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as { error?: string };

      if (!response.ok) {
        setError(data.error ?? "Registration failed.");
        submittingRef.current = false;
        setIsSubmitting(false);
        return;
      }

      const result = await signIn("credentials", {
        email: payload.email,
        password: payload.password,
        redirect: false,
        callbackUrl: "/post-login",
      });

      if (!result?.ok) {
        router.push("/login");
        return;
      }

      router.push(result.url ?? "/post-login");
      router.refresh();
    } catch {
      setError("Registration failed. Please try again.");
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  }

  return (
    <form className="space-y-5" method="post" noValidate onSubmit={onSubmit}>
      <div className="space-y-2">
        <label className="text-sm font-medium" htmlFor="name">
          Full name
        </label>
        <Input
          autoComplete="name"
          id="name"
          name="name"
          placeholder="Enter student full name"
          required
        />
        <FieldError errors={fieldErrors.name} />
      </div>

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
        <label className="text-sm font-medium" htmlFor="password">
          Password
        </label>
        <Input
          autoComplete="new-password"
          id="password"
          minLength={8}
          name="password"
          placeholder="Minimum 8 characters"
          required
          type="password"
        />
        <FieldError errors={fieldErrors.password} />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium" htmlFor="confirmPassword">
          Confirm password
        </label>
        <Input
          autoComplete="new-password"
          id="confirmPassword"
          minLength={8}
          name="confirmPassword"
          placeholder="Re-enter password"
          required
          type="password"
        />
        <FieldError errors={fieldErrors.confirmPassword} />
      </div>

      {error ? (
        <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      ) : null}

      <Button className="w-full" disabled={isSubmitting} type="submit">
        <UserPlus className="size-4" />
        {isSubmitting ? "Creating account..." : "Create account"}
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        Already registered?{" "}
        <Link className="font-medium text-primary hover:underline" href="/login">
          Login
        </Link>
      </p>
    </form>
  );
}
