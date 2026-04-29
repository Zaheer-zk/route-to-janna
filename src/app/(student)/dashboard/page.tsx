import Link from "next/link";

import { SimplePage } from "@/components/layout/simple-page";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function StudentDashboardPage() {
  return (
    <SimplePage
      title="Student Dashboard"
      description="Your enrolled course, progress, pending quizzes, grades, and certificates."
    >
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Current Course</CardTitle>
          </CardHeader>
          <CardContent>
            Foundations of Alimiyat
            <div className="mt-5">
              <Button asChild>
                <Link href="/my-courses">Continue</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Progress</CardTitle>
          </CardHeader>
          <CardContent>0% complete</CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Certificate</CardTitle>
          </CardHeader>
          <CardContent>Available after course completion.</CardContent>
        </Card>
      </div>
    </SimplePage>
  );
}
