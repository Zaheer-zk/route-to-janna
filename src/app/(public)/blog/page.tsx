import Link from "next/link";

import { SimplePage } from "@/components/layout/simple-page";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { db } from "@/lib/db";

export default async function BlogPage() {
  const articles = await db.blogPost.findMany({
    where: { published: true },
    orderBy: { publishedAt: "desc" },
  });

  return (
    <SimplePage
      title="Articles and Q&A"
      description="Islamic articles, Roman English content, and question-answer style posts."
    >
      {articles.length > 0 ? (
        <div className="grid gap-5 md:grid-cols-2">
          {articles.map((article) => (
            <Card key={article.id}>
              <CardHeader>
                <CardTitle>{article.title}</CardTitle>
                <p className="text-sm text-muted-foreground">
                  {article.publishedAt?.toLocaleDateString("en-IN") ?? "Published"}
                </p>
              </CardHeader>
              <CardContent>
                <p className="mb-5">{article.excerpt}</p>
                <Button asChild variant="outline">
                  <Link href={`/blog/${article.slug}`}>Read article</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>No articles published yet</CardTitle>
          </CardHeader>
          <CardContent>
            Articles and Q&A posts will appear here once published by admin.
          </CardContent>
        </Card>
      )}
    </SimplePage>
  );
}
