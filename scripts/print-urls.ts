import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  const lectures = await prisma.lecture.findMany({
    include: { module: { include: { course: true } } }
  });
  console.log("Available lecture URLs:");
  for (const l of lectures) {
    console.log(`http://localhost:3000/learn/${l.module.course.slug}/${l.id}`);
  }
}

main().finally(() => prisma.$disconnect());
