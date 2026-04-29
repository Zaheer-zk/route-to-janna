import { SimplePage } from "@/components/layout/simple-page";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function NewCoursePage() {
  return (
    <SimplePage title="Create Course" description="Upload the basic course details.">
      <form className="grid max-w-2xl gap-4">
        <Input placeholder="Course title" />
        <Input placeholder="Slug" />
        <Input placeholder="Duration" />
        <Input placeholder="Price in INR" type="number" />
        <Button type="submit">Save course</Button>
      </form>
    </SimplePage>
  );
}
