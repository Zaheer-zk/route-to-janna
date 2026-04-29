import Link from "next/link";

import { SimplePage } from "@/components/layout/simple-page";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function MyCoursesPage() {
  return (
    <SimplePage
      title="My Courses"
      description="Lecture modules, materials, quiz locks, and completion status."
    >
      <Card>
        <CardHeader>
          <CardTitle>Module 1: Introduction</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="mb-5">Lecture 1 is ready. Quiz unlocks after watching the lecture.</p>
          <Button asChild>
            <Link href="/learn/course_1/lecture_1">Open lecture</Link>
          </Button>
        </CardContent>
      </Card>
    </SimplePage>
  );
}
