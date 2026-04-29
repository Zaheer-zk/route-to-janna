import Link from "next/link";

import { SimplePage } from "@/components/layout/simple-page";
import { Button } from "@/components/ui/button";

export default function ManageTeachersPage() {
  return (
    <SimplePage
      title="Manage Teachers"
      description="Create teacher accounts, assign courses, and control teacher access."
    >
      <Button asChild>
        <Link href="/admin/teachers/new">Create teacher</Link>
      </Button>
    </SimplePage>
  );
}
