"use client";

import { useState, useTransition } from "react";
import { Loader2, Save } from "lucide-react";

import { saveNote } from "../../actions";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export function LectureNotes({
  lectureId,
  courseId,
  initialNote,
}: {
  lectureId: string;
  courseId: string;
  initialNote: string;
}) {
  const [content, setContent] = useState(initialNote);
  const [isPending, startTransition] = useTransition();
  const [status, setStatus] = useState<"idle" | "saved" | "error">("idle");

  const handleSave = () => {
    setStatus("idle");
    startTransition(async () => {
      const result = await saveNote(lectureId, content, courseId);
      if (result.ok) {
        setStatus("saved");
        setTimeout(() => setStatus("idle"), 3000);
      } else {
        setStatus("error");
      }
    });
  };

  return (
    <div className="flex flex-col gap-3 h-full">
      <Textarea
        className="flex-1 min-h-[200px] resize-none"
        placeholder="Take your notes here..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        disabled={isPending}
      />
      <div className="flex items-center justify-between">
        <div className="text-sm">
          {status === "saved" && <span className="text-green-600">Notes saved successfully!</span>}
          {status === "error" && <span className="text-red-600">Failed to save notes.</span>}
        </div>
        <Button onClick={handleSave} disabled={isPending || content === initialNote}>
          {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
          Save Notes
        </Button>
      </div>
    </div>
  );
}
