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
import { Textarea } from "@/components/ui/textarea";

type CourseOption = {
  id: string;
  title: string;
};

type StudentOption = {
  email: string;
  id: string;
  name: string | null;
};

type LiveClassValues = {
  courseId?: string;
  description?: string | null;
  endsAt?: Date | null;
  startsAt?: Date;
  status?: "SCHEDULED" | "LIVE" | "COMPLETED" | "CANCELLED";
  studentId?: string | null;
  title?: string;
  type?: "GROUP" | "INDIVIDUAL";
  zoomLink?: string;
};

function formatDateTimeLocal(value?: Date | null) {
  if (!value) {
    return "";
  }

  const offsetMs = value.getTimezoneOffset() * 60_000;
  return new Date(value.getTime() - offsetMs).toISOString().slice(0, 16);
}

export function LiveClassForm({
  action,
  courses,
  liveClass,
  students,
  submitLabel,
}: {
  action: (
    previousState: FormActionState,
    formData: FormData,
  ) => Promise<FormActionState>;
  courses: CourseOption[];
  liveClass?: LiveClassValues;
  students: StudentOption[];
  submitLabel: string;
}) {
  const [state, formAction] = useActionState(action, initialFormActionState);
  const fieldErrors = state.fieldErrors ?? {};

  return (
    <form action={formAction} className="grid max-w-3xl gap-5" noValidate>
      <DynamicIslandAlert
        message={state.message}
        token={state}
        type={state.ok ? "success" : "error"}
      />

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor="title">
            Live class title
          </label>
          <Input
            defaultValue={liveClass?.title}
            id="title"
            name="title"
            placeholder="Weekly Alimiyat live class"
            required
          />
          <FieldError errors={fieldErrors.title} />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor="zoomLink">
            Zoom link
          </label>
          <Input
            defaultValue={liveClass?.zoomLink}
            id="zoomLink"
            name="zoomLink"
            placeholder="https://zoom.us/..."
            required
            type="url"
          />
          <FieldError errors={fieldErrors.zoomLink} />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium" htmlFor="description">
          Description
        </label>
        <Textarea
          defaultValue={liveClass?.description ?? ""}
          id="description"
          name="description"
          placeholder="Class details, agenda, or instructions."
        />
        <FieldError errors={fieldErrors.description} />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor="courseId">
            Connected course
          </label>
          <select
            className="h-11 w-full rounded-md border border-border bg-card px-3 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/15"
            defaultValue={liveClass?.courseId ?? ""}
            id="courseId"
            name="courseId"
            required
          >
            <option value="">Select course</option>
            {courses.map((course) => (
              <option key={course.id} value={course.id}>
                {course.title}
              </option>
            ))}
          </select>
          <FieldError errors={fieldErrors.courseId} />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor="type">
            Class type
          </label>
          <select
            className="h-11 w-full rounded-md border border-border bg-card px-3 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/15"
            defaultValue={liveClass?.type ?? "GROUP"}
            id="type"
            name="type"
            required
          >
            <option value="GROUP">Course group class</option>
            <option value="INDIVIDUAL">Individual student class</option>
          </select>
          <FieldError errors={fieldErrors.type} />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor="studentId">
            Student
          </label>
          <select
            className="h-11 w-full rounded-md border border-border bg-card px-3 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/15"
            defaultValue={liveClass?.studentId ?? ""}
            id="studentId"
            name="studentId"
          >
            <option value="">Only required for individual class</option>
            {students.map((student) => (
              <option key={student.id} value={student.id}>
                {student.name ?? student.email}
              </option>
            ))}
          </select>
          <FieldError errors={fieldErrors.studentId} />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor="status">
            Status
          </label>
          <select
            className="h-11 w-full rounded-md border border-border bg-card px-3 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/15"
            defaultValue={liveClass?.status ?? "SCHEDULED"}
            id="status"
            name="status"
            required
          >
            <option value="SCHEDULED">Scheduled</option>
            <option value="LIVE">Live</option>
            <option value="COMPLETED">Completed</option>
            <option value="CANCELLED">Cancelled</option>
          </select>
          <FieldError errors={fieldErrors.status} />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor="startsAt">
            Starts at
          </label>
          <Input
            defaultValue={formatDateTimeLocal(liveClass?.startsAt)}
            id="startsAt"
            name="startsAt"
            required
            type="datetime-local"
          />
          <FieldError errors={fieldErrors.startsAt} />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor="endsAt">
            Ends at
          </label>
          <Input
            defaultValue={formatDateTimeLocal(liveClass?.endsAt)}
            id="endsAt"
            name="endsAt"
            type="datetime-local"
          />
          <FieldError errors={fieldErrors.endsAt} />
        </div>
      </div>

      <SubmitButton className="w-fit" pendingLabel="Saving live class...">
        {submitLabel}
      </SubmitButton>
    </form>
  );
}
