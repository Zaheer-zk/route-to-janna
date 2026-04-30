"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { getServerSession } from "next-auth";
import { z } from "zod";

import { authOptions } from "@/lib/auth";
import type { FormActionState } from "@/lib/action-state";
import { db } from "@/lib/db";

const articleSchema = z.object({
  title: z.string().trim().min(2),
  slug: z.string().trim().min(2),
  excerpt: z.string().trim().min(10),
  content: z.string().trim().min(20),
  published: z.coerce.boolean().default(false),
});

async function requireAdmin() {
  const session = await getServerSession(authOptions);

  if (
    !session?.user ||
    !["ADMIN", "SUPER_ADMIN"].includes(session.user.role)
  ) {
    throw new Error("Admin access required.");
  }
}

function normalizeSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function getArticleData(formData: FormData):
  | {
      data: z.infer<typeof articleSchema> & {
        publishedAt: Date | null;
      };
      ok: true;
    }
  | (FormActionState & { ok: false }) {
  const parsed = articleSchema.safeParse({
    title: formData.get("title"),
    slug: formData.get("slug"),
    excerpt: formData.get("excerpt"),
    content: formData.get("content"),
    published: formData.get("published") === "on",
  });

  if (!parsed.success) {
    return {
      fieldErrors: parsed.error.flatten().fieldErrors,
      message: "Please fix the highlighted article fields.",
      ok: false,
    };
  }

  return {
    data: {
      ...parsed.data,
      slug: normalizeSlug(parsed.data.slug),
      publishedAt: parsed.data.published ? new Date() : null,
    },
    ok: true,
  };
}

export async function createArticle(
  _previousState: FormActionState,
  formData: FormData,
): Promise<FormActionState> {
  await requireAdmin();
  const result = getArticleData(formData);

  if (!result.ok) {
    return result;
  }

  await db.blogPost.create({ data: result.data });

  revalidatePath("/admin/articles");
  revalidatePath("/blog");
  redirect("/admin/articles");
}

export async function updateArticle(
  articleId: string,
  _previousState: FormActionState,
  formData: FormData,
): Promise<FormActionState> {
  await requireAdmin();
  const result = getArticleData(formData);

  if (!result.ok) {
    return result;
  }

  await db.blogPost.update({
    where: { id: articleId },
    data: result.data,
  });

  revalidatePath("/admin/articles");
  revalidatePath("/blog");
  revalidatePath(`/admin/articles/${articleId}/edit`);
  redirect("/admin/articles");
}
