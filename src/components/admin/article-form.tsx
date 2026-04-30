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

type ArticleValues = {
  title?: string;
  slug?: string;
  excerpt?: string;
  content?: string;
  published?: boolean;
};

export function ArticleForm({
  action,
  article,
  submitLabel,
}: {
  action: (
    previousState: FormActionState,
    formData: FormData,
  ) => Promise<FormActionState>;
  article?: ArticleValues;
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
            Article title
          </label>
          <Input
            defaultValue={article?.title}
            id="title"
            name="title"
            placeholder="Article title"
            required
          />
          <FieldError errors={fieldErrors.title} />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor="slug">
            Slug
          </label>
          <Input
            defaultValue={article?.slug}
            id="slug"
            name="slug"
            placeholder="article-slug"
            required
          />
          <FieldError errors={fieldErrors.slug} />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium" htmlFor="excerpt">
          Excerpt
        </label>
        <Textarea
          defaultValue={article?.excerpt}
          id="excerpt"
          name="excerpt"
          placeholder="Short summary for the article list."
          required
        />
        <FieldError errors={fieldErrors.excerpt} />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium" htmlFor="content">
          Content
        </label>
        <Textarea
          className="min-h-80"
          defaultValue={article?.content}
          id="content"
          name="content"
          placeholder="Write the article or Q&A content here."
          required
        />
        <FieldError errors={fieldErrors.content} />
      </div>

      <label className="flex items-center gap-3 text-sm font-medium">
        <input
          className="size-4 accent-primary"
          defaultChecked={article?.published}
          name="published"
          type="checkbox"
        />
        Publish article
      </label>

      <SubmitButton className="w-fit" pendingLabel="Saving article...">
        {submitLabel}
      </SubmitButton>
    </form>
  );
}
