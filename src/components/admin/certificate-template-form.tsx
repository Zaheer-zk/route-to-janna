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

type CertificateTemplateValues = {
  accentColor: string;
  backgroundImageUrl: string | null;
  bodyText: string;
  certificateTitle: string;
  footerText: string;
  instituteName: string;
  name: string;
  signerName: string;
  signerTitle: string;
};

export function CertificateTemplateForm({
  action,
  template,
}: {
  action: (
    previousState: FormActionState,
    formData: FormData,
  ) => Promise<FormActionState>;
  template: CertificateTemplateValues;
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
          <label className="text-sm font-medium" htmlFor="name">
            Template name
          </label>
          <Input defaultValue={template.name} id="name" name="name" required />
          <FieldError errors={fieldErrors.name} />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor="accentColor">
            Accent color
          </label>
          <Input
            defaultValue={template.accentColor}
            id="accentColor"
            name="accentColor"
            placeholder="#11624f"
            required
          />
          <FieldError errors={fieldErrors.accentColor} />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium" htmlFor="backgroundImageUrl">
          Background image URL
        </label>
        <Input
          defaultValue={template.backgroundImageUrl ?? ""}
          id="backgroundImageUrl"
          name="backgroundImageUrl"
          placeholder="https://..."
        />
        <FieldError errors={fieldErrors.backgroundImageUrl} />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor="instituteName">
            Institute name
          </label>
          <Input
            defaultValue={template.instituteName}
            id="instituteName"
            name="instituteName"
            required
          />
          <FieldError errors={fieldErrors.instituteName} />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor="certificateTitle">
            Certificate title
          </label>
          <Input
            defaultValue={template.certificateTitle}
            id="certificateTitle"
            name="certificateTitle"
            required
          />
          <FieldError errors={fieldErrors.certificateTitle} />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium" htmlFor="bodyText">
          Body text
        </label>
        <Textarea
          defaultValue={template.bodyText}
          id="bodyText"
          name="bodyText"
          required
        />
        <FieldError errors={fieldErrors.bodyText} />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium" htmlFor="footerText">
          Footer / verification note
        </label>
        <Textarea
          defaultValue={template.footerText}
          id="footerText"
          name="footerText"
          required
        />
        <FieldError errors={fieldErrors.footerText} />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor="signerName">
            Signer name
          </label>
          <Input
            defaultValue={template.signerName}
            id="signerName"
            name="signerName"
            required
          />
          <FieldError errors={fieldErrors.signerName} />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor="signerTitle">
            Signer title
          </label>
          <Input
            defaultValue={template.signerTitle}
            id="signerTitle"
            name="signerTitle"
            required
          />
          <FieldError errors={fieldErrors.signerTitle} />
        </div>
      </div>

      <SubmitButton className="w-fit" pendingLabel="Saving template...">
        Save certificate template
      </SubmitButton>
    </form>
  );
}
