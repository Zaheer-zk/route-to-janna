import Link from "next/link";

import { SimplePage } from "@/components/layout/simple-page";
import { Button } from "@/components/ui/button";

export default function ManageCoursesPage() {
  return (
    <SimplePage
      title="Manage Courses"
      description="Create, edit, price, publish, and archive institute courses."
    >
      <Button asChild>
        <Link href="/admin/courses/new">Create course</Link>
      </Button>
    </SimplePage>
  );
}
