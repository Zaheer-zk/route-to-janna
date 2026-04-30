"use client";

import { useActionState } from "react";

import {
  initialFormActionState,
  type FormActionState,
} from "@/lib/action-state";
import { DynamicIslandAlert } from "@/components/ui/dynamic-island-alert";
import { FieldError } from "@/components/ui/field-error";
import { SubmitButton } from "@/components/ui/submit-button";
import { Textarea } from "@/components/ui/textarea";

type PaymentStatus = "PENDING" | "PAID" | "FAILED" | "REFUNDED";

export function PaymentStatusForm({
  action,
  defaultStatus,
  defaultValidationNotes,
}: {
  action: (
    previousState: FormActionState,
    formData: FormData,
  ) => Promise<FormActionState>;
  defaultStatus: PaymentStatus;
  defaultValidationNotes?: string | null;
}) {
  const [state, formAction] = useActionState(action, initialFormActionState);
  const fieldErrors = state.fieldErrors ?? {};

  return (
    <form action={formAction} className="grid gap-3 md:grid-cols-[180px_1fr_auto]" noValidate>
      <DynamicIslandAlert
        message={state.message}
        token={state}
        type={state.ok ? "success" : "error"}
      />
      <div className="space-y-2">
        <select
          className="h-11 w-full rounded-md border border-border bg-card px-3 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/15"
          defaultValue={defaultStatus}
          name="status"
        >
          <option value="PENDING">Pending</option>
          <option value="PAID">Paid / verified</option>
          <option value="FAILED">Failed</option>
          <option value="REFUNDED">Refunded</option>
        </select>
        <FieldError errors={fieldErrors.status} />
      </div>
      <div className="space-y-2">
        <Textarea
          className="min-h-11 py-2"
          defaultValue={defaultValidationNotes ?? ""}
          name="validationNotes"
          placeholder="Validation notes, manual check details, refund reason..."
        />
        <FieldError errors={fieldErrors.validationNotes} />
      </div>
      <SubmitButton pendingLabel="Updating...">Update</SubmitButton>
    </form>
  );
}
