import Link from "next/link";

import { SimplePage } from "@/components/layout/simple-page";
import { Button } from "@/components/ui/button";

export default function ManageStudentsPage() {
  return (
    <SimplePage
      title="Manage Students"
      description="View enrollments, progress, grades, and account access."
    >
      <Button asChild>
        <Link href="/admin/students/new">Create student</Link>
      </Button>
    </SimplePage>
  );
}
