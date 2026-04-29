"use client";

import { FormEvent, useState } from "react";

import { Button } from "@/components/ui/button";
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
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setError("");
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

    const response = await fetch("/api/admin/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = (await response.json()) as {
      error?: string;
      user?: { name: string | null; email: string };
    };

    setIsSubmitting(false);

    if (!response.ok) {
      setError(data.error ?? "Could not create account.");
      return;
    }

    event.currentTarget.reset();
    setMessage(`${data.user?.name ?? data.user?.email} created successfully.`);
  }

  return (
    <form className="grid max-w-2xl gap-5" method="post" onSubmit={onSubmit}>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor={`${role}-name`}>
            Full name
          </label>
          <Input id={`${role}-name`} name="name" placeholder="Enter full name" required />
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
