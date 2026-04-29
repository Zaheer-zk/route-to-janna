import Link from "next/link";

import { SimplePage } from "@/components/layout/simple-page";
import { Button } from "@/components/ui/button";

export default function UnauthorizedPage() {
  return (
    <SimplePage
      title="Unauthorized"
      description="Your account does not have permission to access that area."
    >
      <Button asChild>
        <Link href="/login">Go to login</Link>
      </Button>
    </SimplePage>
  );
}
