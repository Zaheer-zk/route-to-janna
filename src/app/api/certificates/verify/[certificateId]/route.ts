import { NextResponse } from "next/server";

import { db } from "@/lib/db";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ certificateId: string }> },
) {
  const { certificateId } = await params;
  const certificate = await db.certificate.findUnique({
    where: { certificateId },
    select: {
      certificateId: true,
      studentName: true,
      courseName: true,
      issuedAt: true,
      status: true,
    },
  });

  if (!certificate || certificate.status !== "ISSUED") {
    return NextResponse.json({ valid: false }, { status: 404 });
  }

  return NextResponse.json({ valid: true, certificate });
}
