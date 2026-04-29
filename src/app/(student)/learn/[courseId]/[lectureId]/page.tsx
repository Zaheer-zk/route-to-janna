import { SimplePage } from "@/components/layout/simple-page";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function LecturePage({
  params,
}: {
  params: Promise<{ courseId: string; lectureId: string }>;
}) {
  const { courseId, lectureId } = await params;

  return (
    <SimplePage
      title="Lecture Player"
      description={`Course: ${courseId}. Lecture: ${lectureId}.`}
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="aspect-video rounded-lg border border-border bg-black" />
        <Card>
          <CardHeader>
            <CardTitle>Lecture Controls</CardTitle>
          </CardHeader>
          <CardContent>
            Video progress tracking and quiz unlocking will connect here.
            <div className="mt-5">
              <Button variant="outline">Quiz locked</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </SimplePage>
  );
}
