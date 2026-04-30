import Link from "next/link";

import { SimplePage } from "@/components/layout/simple-page";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { db } from "@/lib/db";

export default async function ManageArticlesPage() {
  const articles = await db.blogPost.findMany({
    orderBy: { updatedAt: "desc" },
  });

  return (
    <SimplePage
      title="Manage Articles"
      description="Create, edit, publish, and manage Islamic articles and Q&A content."
    >
      <div className="mb-6">
        <Button asChild>
          <Link href="/admin/articles/new">Create article</Link>
        </Button>
      </div>

      {articles.length > 0 ? (
        <div className="grid gap-4">
          {articles.map((article) => (
            <Card key={article.id}>
              <CardHeader>
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div>
                    <CardTitle>{article.title}</CardTitle>
                    <p className="mt-1 text-sm text-muted-foreground">
                      /blog/{article.slug}
                    </p>
                  </div>
                  <span className="w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                    {article.published ? "Published" : "Draft"}
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <p className="mb-5">{article.excerpt}</p>
                <div className="flex flex-wrap gap-2">
                  <Button asChild variant="outline">
                    <Link href={`/admin/articles/${article.id}/edit`}>Edit</Link>
                  </Button>
                  <Button asChild variant="ghost">
                    <Link href={`/blog/${article.slug}`}>Public page</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>No articles yet</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-5">Create your first article or Q&A post.</p>
            <Button asChild>
              <Link href="/admin/articles/new">Create article</Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </SimplePage>
  );
}
