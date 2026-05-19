import "dotenv/config";

import bcrypt from "bcryptjs";
import { PrismaPg } from "@prisma/adapter-pg";

import { PrismaClient } from "../../src/generated/prisma/client";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

// Placeholder login emails — update them to the teachers' real addresses
// from the admin teacher pages once available.
const DEFAULT_PASSWORD = "ChangeMe@123456";

const teachers = [
  { name: "Mohammadi Soheba Tabassum", email: "soheba.tabassum@routetojannah.test" },
  { name: "Sumaiya Nosheen Al Athari Al Siddiqi", email: "sumaiya.nosheen@routetojannah.test" },
  { name: "Yasmeen Farwa Mohammadi Siddiqi", email: "yasmeen.farwa@routetojannah.test" },
  { name: "Varda Taiyebati", email: "varda.taiyebati@routetojannah.test" },
  { name: "Ayesha Jameeluddin", email: "ayesha.jameeluddin@routetojannah.test" },
  { name: "Safiya Ghouri Sanabili", email: "safiya.ghouri@routetojannah.test" },
  { name: "Umme Atiya Ansari Mohammadi", email: "umme.atiya@routetojannah.test" },
];

async function main() {
  const passwordHash = await bcrypt.hash(DEFAULT_PASSWORD, 12);

  for (const teacher of teachers) {
    const existing = await prisma.user.findUnique({
      where: { email: teacher.email },
    });

    if (existing) {
      // Keep any password the teacher may have already changed.
      await prisma.user.update({
        where: { email: teacher.email },
        data: { name: teacher.name, role: "TEACHER" },
      });
      console.log(`Updated teacher: ${teacher.name}`);
    } else {
      await prisma.user.create({
        data: {
          name: teacher.name,
          email: teacher.email,
          role: "TEACHER",
          passwordHash,
        },
      });
      console.log(`Created teacher: ${teacher.name}`);
    }
  }

  console.log(`\n--- Teacher seed complete: ${teachers.length} teachers ---`);
  console.log(`Default password for new teacher accounts: ${DEFAULT_PASSWORD}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
