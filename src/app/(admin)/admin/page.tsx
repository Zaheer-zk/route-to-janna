import Link from "next/link";

import { SimplePage } from "@/components/layout/simple-page";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const adminLinks = [
  ["Courses", "/admin/courses"],
  ["Teachers", "/admin/teachers"],
  ["Lectures", "/admin/lectures"],
  ["Quizzes", "/admin/quizzes"],
  ["Students", "/admin/students"],
  ["Payments", "/admin/payments"],
];

export default function AdminDashboardPage() {
  return (
    <SimplePage
      title="Admin Dashboard"
      description="Manage courses, lectures, quizzes, students, payments, and certificates."
    >
      <div className="grid gap-4 md:grid-cols-3">
        {adminLinks.map(([label, href]) => (
          <Link href={href} key={href}>
            <Card className="transition-colors hover:bg-muted">
              <CardHeader>
                <CardTitle>{label}</CardTitle>
              </CardHeader>
              <CardContent>Open {label.toLowerCase()} management.</CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </SimplePage>
  );
}
