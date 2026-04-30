"use client";

import { useActionState } from "react";

import {
  initialFormActionState,
  type FormActionState,
} from "@/lib/action-state";
import { DynamicIslandAlert } from "@/components/ui/dynamic-island-alert";
import { FieldError } from "@/components/ui/field-error";
import { Input } from "@/components/ui/input";
import { SubmitButton } from "@/components/ui/submit-button";

type CourseOption = {
  id: string;
  title: string;
  status: string;
};

type UserValues = {
  name: string | null;
  email: string;
};

export function ManagedUserForm({
  action,
  user,
}: {
  action: (
    previousState: FormActionState,
    formData: FormData,
  ) => Promise<FormActionState>;
  user: UserValues;
}) {
  const [state, formAction] = useActionState(action, initialFormActionState);
  const fieldErrors = state.fieldErrors ?? {};

  return (
    <form action={formAction} className="grid gap-4" noValidate>
      <DynamicIslandAlert
        message={state.message}
        token={state}
        type={state.ok ? "success" : "error"}
      />
      <div className="space-y-2">
        <label className="text-sm font-medium" htmlFor="name">
          Full name
        </label>
        <Input
          defaultValue={user.name ?? ""}
          id="name"
          name="name"
          placeholder="Full name"
          required
        />
        <FieldError errors={fieldErrors.name} />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium" htmlFor="email">
          Email
        </label>
        <Input
          defaultValue={user.email}
          id="email"
          name="email"
          placeholder="Email"
          required
          type="email"
        />
        <FieldError errors={fieldErrors.email} />
      </div>
      <SubmitButton className="w-fit" pendingLabel="Updating details...">
        Update details
      </SubmitButton>
    </form>
  );
}

export function PasswordResetForm({
  action,
}: {
  action: (
    previousState: FormActionState,
    formData: FormData,
  ) => Promise<FormActionState>;
}) {
  const [state, formAction] = useActionState(action, initialFormActionState);
  const fieldErrors = state.fieldErrors ?? {};

  return (
    <form action={formAction} className="grid gap-4" noValidate>
      <DynamicIslandAlert
        message={state.message}
        token={state}
        type={state.ok ? "success" : "error"}
      />
      <div className="space-y-2">
        <label className="text-sm font-medium" htmlFor="password">
          New temporary password
        </label>
        <Input
          id="password"
          minLength={8}
          name="password"
          placeholder="Minimum 8 characters"
          required
          type="password"
        />
        <FieldError errors={fieldErrors.password} />
      </div>
      <SubmitButton className="w-fit" pendingLabel="Resetting password..." variant="outline">
        Reset password
      </SubmitButton>
    </form>
  );
}

export function CourseSelectActionForm({
  action,
  courses,
  emptyLabel,
  submitLabel,
}: {
  action: (
    previousState: FormActionState,
    formData: FormData,
  ) => Promise<FormActionState>;
  courses: CourseOption[];
  emptyLabel: string;
  submitLabel: string;
}) {
  const [state, formAction] = useActionState(action, initialFormActionState);
  const fieldErrors = state.fieldErrors ?? {};

  return (
    <form action={formAction} className="grid gap-4" noValidate>
      <DynamicIslandAlert
        message={state.message}
        token={state}
        type={state.ok ? "success" : "error"}
      />
      <div className="space-y-2">
        <select
          className="h-11 w-full rounded-md border border-border bg-card px-3 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/15"
          name="courseId"
          required
        >
          <option value="">{emptyLabel}</option>
          {courses.map((course) => (
            <option key={course.id} value={course.id}>
              {course.title} ({course.status})
            </option>
          ))}
        </select>
        <FieldError errors={fieldErrors.courseId} />
      </div>
      <SubmitButton
        className="w-fit"
        disabled={courses.length === 0}
        pendingLabel="Saving access..."
      >
        {submitLabel}
      </SubmitButton>
    </form>
  );
}
