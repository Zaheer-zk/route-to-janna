import { ArticleForm } from "@/components/admin/article-form";
import { SimplePage } from "@/components/layout/simple-page";
import { createArticle } from "@/app/(admin)/admin/articles/actions";

export default function NewArticlePage() {
  return (
    <SimplePage
      title="Create Article"
      description="Publish Islamic articles, Roman English content, and question-answer posts."
    >
      <ArticleForm action={createArticle} submitLabel="Save article" />
    </SimplePage>
  );
}
