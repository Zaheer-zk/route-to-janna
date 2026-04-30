"use client";

import { useActionState } from "react";

import type { CourseStatus } from "@/generated/prisma/client";
import {
  initialFormActionState,
  type FormActionState,
} from "@/lib/action-state";
import { DynamicIslandAlert } from "@/components/ui/dynamic-island-alert";
import { Input } from "@/components/ui/input";
import { SubmitButton } from "@/components/ui/submit-button";
import { Textarea } from "@/components/ui/textarea";

type TeacherOption = {
  id: string;
  name: string | null;
  email: string;
};

type CourseFormValues = {
  title?: string;
  slug?: string;
  summary?: string;
  description?: string;
  duration?: string;
  priceInr?: number;
  imageUrl?: string | null;
  status?: CourseStatus;
  teacherId?: string | null;
};

function FieldError({ errors }: { errors?: string[] }) {
  if (!errors?.length) {
    return null;
  }

  return <p className="text-sm font-medium text-red-600">{errors[0]}</p>;
}

export function CourseForm({
  action,
  course,
  submitLabel,
  teachers,
}: {
  action: (
    previousState: FormActionState,
    formData: FormData,
  ) => Promise<FormActionState>;
  course?: CourseFormValues;
  submitLabel: string;
  teachers: TeacherOption[];
}) {
  const [state, formAction] = useActionState(action, initialFormActionState);
  const fieldErrors = state.fieldErrors ?? {};

  return (
    <form action={formAction} className="grid max-w-3xl gap-5" noValidate>
      <DynamicIslandAlert
        message={state.ok ? undefined : state.message}
        token={state}
      />

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor="title">
            Course title
          </label>
          <Input
            defaultValue={course?.title}
            id="title"
            name="title"
            placeholder="Foundations of Alimiyat"
            required
          />
          <FieldError errors={fieldErrors.title} />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor="slug">
            Slug
          </label>
          <Input
            defaultValue={course?.slug}
            id="slug"
            name="slug"
            placeholder="foundations-of-alimiyat"
            required
          />
          <FieldError errors={fieldErrors.slug} />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium" htmlFor="summary">
          Short summary
        </label>
        <Textarea
          defaultValue={course?.summary}
          id="summary"
          name="summary"
          placeholder="Short course summary for listings."
          required
        />
        <FieldError errors={fieldErrors.summary} />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium" htmlFor="description">
          Full description
        </label>
        <Textarea
          defaultValue={course?.description}
          id="description"
          name="description"
          placeholder="Detailed course description, outcomes, syllabus, and requirements."
          required
        />
        <FieldError errors={fieldErrors.description} />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor="duration">
            Duration
          </label>
          <Input
            defaultValue={course?.duration}
            id="duration"
            name="duration"
            placeholder="12 weeks"
            required
          />
          <FieldError errors={fieldErrors.duration} />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor="priceInr">
            Price in INR
          </label>
          <Input
            defaultValue={course?.priceInr}
            id="priceInr"
            min={0}
            name="priceInr"
            placeholder="4999"
            required
            type="number"
          />
          <FieldError errors={fieldErrors.priceInr} />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium" htmlFor="imageUrl">
          Course image URL
        </label>
        <Input
          defaultValue={course?.imageUrl ?? ""}
          id="imageUrl"
          name="imageUrl"
          placeholder="https://..."
        />
        <FieldError errors={fieldErrors.imageUrl} />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor="status">
            Status
          </label>
          <select
            className="h-11 w-full rounded-md border border-border bg-card px-3 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/15"
            defaultValue={course?.status ?? "DRAFT"}
            id="status"
            name="status"
          >
            <option value="DRAFT">Draft</option>
            <option value="PUBLISHED">Published</option>
            <option value="ARCHIVED">Archived</option>
          </select>
          <FieldError errors={fieldErrors.status} />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor="teacherId">
            Teacher
          </label>
          <select
            className="h-11 w-full rounded-md border border-border bg-card px-3 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/15"
            defaultValue={course?.teacherId ?? ""}
            id="teacherId"
            name="teacherId"
          >
            <option value="">No teacher assigned</option>
            {teachers.map((teacher) => (
              <option key={teacher.id} value={teacher.id}>
                {teacher.name ?? teacher.email}
              </option>
            ))}
          </select>
          <FieldError errors={fieldErrors.teacherId} />
        </div>
      </div>

      <SubmitButton className="w-fit" pendingLabel="Saving course...">
        {submitLabel}
      </SubmitButton>
    </form>
  );
}
