import Link from "next/link";

import { SimplePage } from "@/components/layout/simple-page";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <SimplePage
      title="Course Details"
      description={`Course slug: ${slug}. Replace this placeholder with database-backed course content.`}
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <Card>
          <CardHeader>
            <CardTitle>Syllabus</CardTitle>
          </CardHeader>
          <CardContent>
            Modules, lecture list, teacher details, materials, quizzes, and
            certificate rules will be shown here.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Enroll</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-5">Razorpay checkout will start from this step.</p>
            <Button asChild>
              <Link href="/checkout">Continue to payment</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </SimplePage>
  );
}
