import { notFound } from "next/navigation";

import { SimplePage } from "@/components/layout/simple-page";
import { BackButton } from "@/components/ui/back-button";
import { Card, CardContent } from "@/components/ui/card";
import { db } from "@/lib/db";

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await db.blogPost.findFirst({
    where: {
      slug,
      published: true,
    },
  });

  if (!article) {
    notFound();
  }

  return (
    <SimplePage title={article.title} description={article.excerpt}>
      <div className="mb-6">
        <BackButton fallbackHref="/blog" label="Back to articles" />
      </div>
      <Card>
        <CardContent className="whitespace-pre-wrap p-6 text-base leading-8 text-foreground">
          {article.content}
        </CardContent>
      </Card>
    </SimplePage>
  );
}
