import { notFound } from "next/navigation";

import { updateArticle } from "@/app/(admin)/admin/articles/actions";
import { ArticleForm } from "@/components/admin/article-form";
import { SimplePage } from "@/components/layout/simple-page";
import { BackButton } from "@/components/ui/back-button";
import { db } from "@/lib/db";

export default async function EditArticlePage({
  params,
}: {
  params: Promise<{ articleId: string }>;
}) {
  const { articleId } = await params;
  const article = await db.blogPost.findUnique({
    where: { id: articleId },
  });

  if (!article) {
    notFound();
  }

  const action = updateArticle.bind(null, article.id);

  return (
    <SimplePage
      title="Edit Article"
      description="Update article details, content, and publish status."
    >
      <div className="mb-6">
        <BackButton fallbackHref="/admin/articles" label="Back to articles" />
      </div>
      <ArticleForm
        action={action}
        article={article}
        submitLabel="Update article"
      />
    </SimplePage>
  );
}
