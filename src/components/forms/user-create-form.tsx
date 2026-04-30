"use client";

import { FormEvent, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field-error";
import { Input } from "@/components/ui/input";

export function UserCreateForm({
  role,
  submitLabel,
}: {
  role: "teacher" | "student";
  submitLabel: string;
}) {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{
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
    setMessage("");
    setError("");
    setFieldErrors({});
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? ""),
      role: role === "teacher" ? "TEACHER" : "STUDENT",
      courseAccess: String(formData.get("course") ?? ""),
      assignedCourses: String(formData.get("assignedCourses") ?? ""),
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
    };

    if (nextFieldErrors.name || nextFieldErrors.email || nextFieldErrors.password) {
      setFieldErrors(nextFieldErrors);
      submittingRef.current = false;
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as {
        error?: string;
        user?: { name: string | null; email: string };
      };

      if (!response.ok) {
        setError(data.error ?? "Could not create account.");
        return;
      }

      event.currentTarget.reset();
      setMessage(`${data.user?.name ?? data.user?.email} created successfully.`);
    } catch {
      setError("Could not create account. Please try again.");
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  }

  return (
    <form className="grid max-w-2xl gap-5" method="post" noValidate onSubmit={onSubmit}>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor={`${role}-name`}>
            Full name
          </label>
          <Input id={`${role}-name`} name="name" placeholder="Enter full name" required />
          <FieldError errors={fieldErrors.name} />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor={`${role}-email`}>
            Email address
          </label>
          <Input
            id={`${role}-email`}
            name="email"
            placeholder="name@example.com"
            required
            type="email"
          />
          <FieldError errors={fieldErrors.email} />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor={`${role}-password`}>
            Temporary password
          </label>
          <Input
            id={`${role}-password`}
            minLength={8}
            name="password"
            placeholder="Minimum 8 characters"
            required
            type="password"
          />
          <FieldError errors={fieldErrors.password} />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor={`${role}-status`}>
            Access status
          </label>
          <Input id={`${role}-status`} name="status" placeholder="Active" />
        </div>
      </div>

      {role === "student" ? (
        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor="course">
            Course access
          </label>
          <Input id="course" name="course" placeholder="Select or enter course" />
        </div>
      ) : (
        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor="assigned-courses">
            Assigned courses
          </label>
          <Input
            id="assigned-courses"
            name="assignedCourses"
            placeholder="Course names or IDs"
          />
        </div>
      )}

      {error ? (
        <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      ) : null}
      {message ? (
        <p className="rounded-md border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-700">
          {message}
        </p>
      ) : null}

      <Button className="w-fit" disabled={isSubmitting} type="submit">
        {isSubmitting ? "Creating..." : submitLabel}
      </Button>
    </form>
  );
}
