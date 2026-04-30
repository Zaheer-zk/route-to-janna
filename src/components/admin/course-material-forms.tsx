"use client";

import { useActionState } from "react";

import {
  initialFormActionState,
  type FormActionState,
} from "@/lib/action-state";
import { DynamicIslandAlert } from "@/components/ui/dynamic-island-alert";
import { Input } from "@/components/ui/input";
import { SubmitButton } from "@/components/ui/submit-button";
import { Textarea } from "@/components/ui/textarea";

type MaterialAction = (
  previousState: FormActionState,
  formData: FormData,
) => Promise<FormActionState>;

type ModuleOption = {
  id: string;
  position: number;
  title: string;
};

type EnrollmentOption = {
  id: string;
  user: {
    email: string;
    id: string;
    name: string | null;
  };
};

function FieldError({ errors }: { errors?: string[] }) {
  if (!errors?.length) {
    return null;
  }

  return <p className="text-sm font-medium text-red-600">{errors[0]}</p>;
}

function FormAlert({ state }: { state: FormActionState }) {
  if (!state.message) {
    return null;
  }

  return (
    <DynamicIslandAlert
      message={state.message}
      token={state}
      type={state.ok ? "success" : "error"}
    />
  );
}

export function ModuleForm({ action }: { action: MaterialAction }) {
  const [state, formAction] = useActionState(action, initialFormActionState);
  const fieldErrors = state.fieldErrors ?? {};

  return (
    <form action={formAction} className="grid gap-4" noValidate>
      <FormAlert state={state} />
      <div className="space-y-2">
        <Input name="title" placeholder="Module title" required />
        <FieldError errors={fieldErrors.title} />
      </div>
      <div className="space-y-2">
        <Input
          min={1}
          name="position"
          placeholder="Position"
          required
          type="number"
        />
        <FieldError errors={fieldErrors.position} />
      </div>
      <SubmitButton pendingLabel="Adding module...">Add module</SubmitButton>
    </form>
  );
}

export function LectureForm({
  action,
  modules,
}: {
  action: MaterialAction;
  modules: ModuleOption[];
}) {
  const [state, formAction] = useActionState(action, initialFormActionState);
  const fieldErrors = state.fieldErrors ?? {};

  return (
    <form action={formAction} className="grid gap-4" noValidate>
      <FormAlert state={state} />
      <div className="space-y-2">
        <select
          className="h-11 w-full rounded-md border border-border bg-card px-3 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/15"
          name="moduleId"
          required
        >
          <option value="">Select module</option>
          {modules.map((module) => (
            <option key={module.id} value={module.id}>
              {module.position}. {module.title}
            </option>
          ))}
        </select>
        <FieldError errors={fieldErrors.moduleId} />
      </div>
      <div className="space-y-2">
        <Input name="title" placeholder="Lecture title" required />
        <FieldError errors={fieldErrors.title} />
      </div>
      <Textarea name="description" placeholder="Lecture notes or description" />
      <Input
        name="youtubeVideoId"
        placeholder="YouTube video ID or unlisted link reference"
      />
      <Input name="materialUrl" placeholder="PDF/material URL" />
      <div className="space-y-2">
        <Input
          min={1}
          name="position"
          placeholder="Lecture position"
          required
          type="number"
        />
        <FieldError errors={fieldErrors.position} />
      </div>
      <SubmitButton
        disabled={modules.length === 0}
        pendingLabel="Adding lecture..."
      >
        Add lecture
      </SubmitButton>
    </form>
  );
}

export function LiveSessionForm({
  action,
  enrollments,
}: {
  action: MaterialAction;
  enrollments: EnrollmentOption[];
}) {
  const [state, formAction] = useActionState(action, initialFormActionState);
  const fieldErrors = state.fieldErrors ?? {};

  return (
    <form action={formAction} className="grid gap-4" noValidate>
      <FormAlert state={state} />
      <div className="space-y-2">
        <Input name="title" placeholder="Session title" required />
        <FieldError errors={fieldErrors.title} />
      </div>
      <Textarea name="description" placeholder="Session details" />
      <div className="space-y-2">
        <Input
          name="zoomLink"
          placeholder="Zoom meeting link"
          required
          type="url"
        />
        <FieldError errors={fieldErrors.zoomLink} />
      </div>
      <div className="space-y-2">
        <Input name="startsAt" required type="datetime-local" />
        <FieldError errors={fieldErrors.startsAt} />
      </div>
      <Input name="endsAt" type="datetime-local" />
      <div className="space-y-2">
        <select
          className="h-11 w-full rounded-md border border-border bg-card px-3 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/15"
          name="type"
          required
        >
          <option value="GROUP">Group course session</option>
          <option value="INDIVIDUAL">Individual student session</option>
        </select>
        <FieldError errors={fieldErrors.type} />
      </div>
      <div className="space-y-2">
        <select
          className="h-11 w-full rounded-md border border-border bg-card px-3 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/15"
          name="studentId"
        >
          <option value="">Only for individual sessions</option>
          {enrollments.map((enrollment) => (
            <option key={enrollment.id} value={enrollment.user.id}>
              {enrollment.user.name ?? enrollment.user.email}
            </option>
          ))}
        </select>
        <FieldError errors={fieldErrors.studentId} />
      </div>
      <SubmitButton pendingLabel="Adding session...">
        Add live session
      </SubmitButton>
    </form>
  );
}
