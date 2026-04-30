import "dotenv/config";

import bcrypt from "bcryptjs";
import { PrismaPg } from "@prisma/adapter-pg";

import { PrismaClient, UserRole } from "../../src/generated/prisma/client";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

const seedUsers = [
  {
    name: "Super Admin",
    email: "superadmin@routetojanna.test",
    password: "ChangeMe@123456",
    role: UserRole.SUPER_ADMIN,
  },
  {
    name: "Institute Admin",
    email: "admin@routetojanna.test",
    password: "ChangeMe@123456",
    role: UserRole.ADMIN,
  },
  {
    name: "Test Teacher",
    email: "teacher@routetojanna.test",
    password: "ChangeMe@123456",
    role: UserRole.TEACHER,
  },
  {
    name: "Test Student",
    email: "student@routetojanna.test",
    password: "ChangeMe@123456",
    role: UserRole.STUDENT,
  },
];

async function main() {
  for (const user of seedUsers) {
    const passwordHash = await bcrypt.hash(user.password, 12);

    await prisma.user.upsert({
      where: { email: user.email },
      update: {
        name: user.name,
        passwordHash,
        role: user.role,
      },
      create: {
        name: user.name,
        email: user.email,
        passwordHash,
        role: user.role,
      },
    });

    console.log(`Seeded ${user.role}: ${user.email}`);
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
