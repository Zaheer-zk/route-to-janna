import "dotenv/config";

import { PrismaPg } from "@prisma/adapter-pg";

import { PrismaClient } from "../../src/generated/prisma/client";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

type SeedLecture = {
  title: string;
  description: string;
  materialUrl?: string;
};

type SeedModule = {
  title: string;
  lectures: SeedLecture[];
};

type SeedCourse = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  duration: string;
  priceInr: number;
  modules: SeedModule[];
};

const courses: SeedCourse[] = [
  {
    slug: "surah-al-fatiha",
    title: "Surah Al-Fatihah — Tafsir",
    summary:
      "A verse-by-verse study of Surah Al-Fatihah, the opening chapter of the Qur'an — its meanings, themes, and great status in the prayer of every believer.",
    description:
      "This course presents a clear, verse-by-verse Tafsir of Surah Al-Fatihah. Students learn its meanings, the lessons of Tawhid and worship it carries, and why it is recited in every unit of prayer — explained from authentic sources upon the understanding of the Salaf-us-Saliheen. The course includes a complete video lesson playlist and a final exam to assess understanding.",
    duration: "Self-paced",
    priceInr: 0,
    modules: [
      {
        title: "Lessons & Assessment",
        lectures: [
          {
            title: "Video Lessons — Surah Al-Fatihah (YouTube Playlist)",
            description: "Watch the full Tafsir lesson series for Surah Al-Fatihah.",
            materialUrl:
              "https://www.youtube.com/playlist?list=PLuvJHZ81D45W9CJt9rpsBoCfm_27g7Ar6",
          },
          {
            title: "Final Exam — Surah Al-Fatihah",
            description: "Complete the final exam after finishing the lessons.",
            materialUrl: "https://forms.gle/Z25Ng8BrVFW6Hchw9",
          },
        ],
      },
    ],
  },
  {
    slug: "surah-al-mulk",
    title: "Surah Al-Mulk — Tafsir",
    summary:
      "The meanings, themes, and virtues of Surah Al-Mulk (Chapter 67), studied verse by verse.",
    description:
      "A verse-by-verse Tafsir of Surah Al-Mulk, studying its meanings and reminders about the dominion of Allah, life and death, and accountability — taught from authentic sources upon the understanding of the Salaf-us-Saliheen. The course includes a complete video lesson playlist and a final exam.",
    duration: "Self-paced",
    priceInr: 0,
    modules: [
      {
        title: "Lessons & Assessment",
        lectures: [
          {
            title: "Video Lessons — Surah Al-Mulk (YouTube Playlist)",
            description: "Watch the full Tafsir lesson series for Surah Al-Mulk.",
            materialUrl:
              "https://www.youtube.com/playlist?list=PLuvJHZ81D45VNRZPEG7e_0Nn2IPwfOeHU",
          },
          {
            title: "Final Exam — Surah Al-Mulk",
            description: "Complete the final exam after finishing the lessons.",
            materialUrl: "https://forms.gle/stiq7UDrgJKYToT18",
          },
        ],
      },
    ],
  },
  {
    slug: "surah-ar-rahman",
    title: "Surah Ar-Rahman — Tafsir",
    summary:
      "A study of Surah Ar-Rahman (Chapter 55) and its repeated reminder of the countless favours of Allah.",
    description:
      "A verse-by-verse Tafsir of Surah Ar-Rahman, reflecting on the favours and mercy of Allah and the recurring call to gratitude — taught from authentic sources upon the understanding of the Salaf-us-Saliheen. The course includes a complete video lesson playlist and a final exam.",
    duration: "Self-paced",
    priceInr: 0,
    modules: [
      {
        title: "Lessons & Assessment",
        lectures: [
          {
            title: "Video Lessons — Surah Ar-Rahman (YouTube Playlist)",
            description: "Watch the full Tafsir lesson series for Surah Ar-Rahman.",
            materialUrl:
              "https://www.youtube.com/playlist?list=PLuvJHZ81D45VfEaAenZIHCrTTDC0NlywL",
          },
          {
            title: "Final Exam — Surah Ar-Rahman",
            description: "Complete the final exam after finishing the lessons.",
            materialUrl: "https://forms.gle/cosydBipBsCaiSGQ9",
          },
        ],
      },
    ],
  },
  {
    slug: "surah-al-waqiah",
    title: "Surah Al-Waqi'ah — Tafsir",
    summary:
      "A study of Surah Al-Waqi'ah (Chapter 56) and its description of the Day of Judgement and the three groups of people.",
    description:
      "A verse-by-verse Tafsir of Surah Al-Waqi'ah, studying its description of the Hereafter and the categories of people on the Day of Judgement — taught from authentic sources upon the understanding of the Salaf-us-Saliheen. The course includes a complete video lesson playlist and a final exam.",
    duration: "Self-paced",
    priceInr: 0,
    modules: [
      {
        title: "Lessons & Assessment",
        lectures: [
          {
            title: "Video Lessons — Surah Al-Waqi'ah (YouTube Playlist)",
            description: "Watch the full Tafsir lesson series for Surah Al-Waqi'ah.",
            materialUrl:
              "https://www.youtube.com/playlist?list=PLuvJHZ81D45VQ_YdolPDtJoE1-eiESnmO",
          },
          {
            title: "Final Exam — Surah Al-Waqi'ah",
            description: "Complete the final exam after finishing the lessons.",
            materialUrl: "https://forms.gle/YiWY7g8vLiXspBTh8",
          },
        ],
      },
    ],
  },
  {
    slug: "surah-an-noor",
    title: "Surah An-Noor — Tafsir",
    summary:
      "A study of Surah An-Noor (Chapter 24) and its guidance on modesty, manners, and an upright society.",
    description:
      "A verse-by-verse Tafsir of Surah An-Noor, studying its rulings and guidance on modesty, family life, and upright Islamic manners — taught from authentic sources upon the understanding of the Salaf-us-Saliheen. The course includes a complete video lesson playlist and a final exam.",
    duration: "Self-paced",
    priceInr: 0,
    modules: [
      {
        title: "Lessons & Assessment",
        lectures: [
          {
            title: "Video Lessons — Surah An-Noor (YouTube Playlist)",
            description: "Watch the full Tafsir lesson series for Surah An-Noor.",
            materialUrl:
              "https://www.youtube.com/playlist?list=PLuvJHZ81D45V531vPP64QEXwiCraaAN_j",
          },
          {
            title: "Final Exam — Surah An-Noor",
            description: "Complete the final exam after finishing the lessons.",
            materialUrl: "https://forms.gle/M7epLjKqbatzDmY67",
          },
        ],
      },
    ],
  },
  {
    slug: "al-qawaid-al-arba",
    title: "Al-Qawa'id al-Arba' (The Four Principles)",
    summary:
      "A short, foundational treatise on the four principles that clarify the reality of Tawhid and Shirk.",
    description:
      "Al-Qawa'id al-Arba' is a concise treatise that explains four essential principles for understanding Tawhid and recognising Shirk. This course studies the treatise and includes an online quiz to assess understanding.",
    duration: "Self-paced",
    priceInr: 0,
    modules: [
      {
        title: "Assessment",
        lectures: [
          {
            title: "Course Quiz — Al-Qawa'id al-Arba'",
            description: "Take the online quiz for Al-Qawa'id al-Arba'.",
            materialUrl: "https://quizzory.in/id/694e8a3c2aabb6d2b954e029",
          },
        ],
      },
    ],
  },
  {
    slug: "usool-al-thalatha",
    title: "Usool al-Thalatha (The Three Fundamental Principles)",
    summary:
      "A study of the three principles every person must know: their Lord, their religion, and their Prophet.",
    description:
      "Usool al-Thalatha is a foundational treatise covering the three fundamental principles every Muslim must know and act upon. This course studies the treatise through a complete video lesson playlist, taught upon the understanding of the Salaf-us-Saliheen.",
    duration: "Self-paced",
    priceInr: 0,
    modules: [
      {
        title: "Lessons",
        lectures: [
          {
            title: "Video Lessons — Usool al-Thalatha (YouTube Playlist)",
            description: "Watch the full lesson series for Usool al-Thalatha.",
            materialUrl:
              "https://www.youtube.com/playlist?list=PLuvJHZ81D45Wld-CbkQFFxfBGrFJ-m03j",
          },
        ],
      },
    ],
  },
  {
    slug: "apna-aqeedah",
    title: "Aqeedah Studies — Apna Aqeeda",
    summary:
      "A foundational study of correct Islamic creed (Aqeedah) based on the book 'Apna Aqeeda'.",
    description:
      "A foundational course in correct Islamic creed (Aqeedah), studied through the book 'Apna Aqeeda'. Students build a sound understanding of belief upon the Qur'an and Sunnah according to the understanding of the Salaf-us-Saliheen.",
    duration: "Self-paced",
    priceInr: 0,
    modules: [
      {
        title: "Course Book",
        lectures: [
          {
            title: "Recommended Book — Apna Aqeeda",
            description:
              "This course is based on the book 'Apna Aqeeda'. Reading material is shared with enrolled students.",
          },
        ],
      },
    ],
  },
  {
    slug: "personality-development",
    title: "Personality Development Course",
    summary:
      "An Islamic personality development course focused on building beautiful character, manners, and confidence in young learners.",
    description:
      "An Islamic personality development course that helps students grow in beautiful character (Akhlaq), good manners (Adab), and confidence — nurturing both the heart and conduct upon Islamic guidance. Course material is regularly updated.",
    duration: "Self-paced",
    priceInr: 0,
    modules: [],
  },
];

async function upsertCourse(data: SeedCourse) {
  const existing = await prisma.course.findUnique({
    where: { slug: data.slug },
  });

  const courseData = {
    title: data.title,
    summary: data.summary,
    description: data.description,
    duration: data.duration,
    priceInr: data.priceInr,
    status: "PUBLISHED" as const,
  };

  const course = existing
    ? await prisma.course.update({
        where: { slug: data.slug },
        data: courseData,
      })
    : await prisma.course.create({
        data: { slug: data.slug, ...courseData },
      });

  console.log(`${existing ? "Updated" : "Created"} course: ${course.title}`);

  for (let i = 0; i < data.modules.length; i++) {
    const mod = data.modules[i];
    const position = i + 1;

    const existingModule = await prisma.module.findFirst({
      where: { courseId: course.id, position },
    });

    if (existingModule) {
      continue;
    }

    const createdModule = await prisma.module.create({
      data: { courseId: course.id, title: mod.title, position },
    });

    await prisma.lecture.createMany({
      data: mod.lectures.map((lecture, index) => ({
        moduleId: createdModule.id,
        title: lecture.title,
        description: lecture.description,
        materialUrl: lecture.materialUrl ?? null,
        position: index + 1,
      })),
    });

    console.log(
      `  Added module "${mod.title}" with ${mod.lectures.length} lecture(s)`,
    );
  }
}

async function main() {
  for (const course of courses) {
    await upsertCourse(course);
  }

  console.log(`\n--- Course seed complete: ${courses.length} courses ---`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
