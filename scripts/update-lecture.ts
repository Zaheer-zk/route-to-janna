import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  const lecture = await prisma.lecture.findFirst({ where: { position: 1 } });
  if (lecture) {
    await prisma.lecture.update({
      where: { id: lecture.id },
      data: { youtubeVideoId: "jNQXAC9IVRw" }
    });
    console.log("Updated lecture with video ID");
  }
}

main().finally(() => prisma.$disconnect());
