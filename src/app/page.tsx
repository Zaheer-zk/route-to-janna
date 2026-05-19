import Link from "next/link";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  BookOpen,
  CalendarDays,
  CirclePlay,
  GraduationCap,
  Quote,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { siteConfig } from "@/config/site";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

const liveCourses = [
  {
    title: "Surah Al-Fatihah — Tafsir",
    status: "Open Now",
    duration: "Self-paced",
    description:
      "A verse-by-verse study of the opening chapter of the Qur'an and its great lessons.",
  },
  {
    title: "Surah Al-Mulk — Tafsir",
    status: "Open Now",
    duration: "Self-paced",
    description:
      "The meanings, themes, and virtues of Surah Al-Mulk, explained from authentic sources.",
  },
  {
    title: "4-Year 'Alimiyyah Program (Ladies)",
    status: "Admissions Open",
    duration: "4 years",
    description:
      "A structured online program for sisters seeking deep Islamic knowledge from home.",
  },
];

const instituteDetails = [
  {
    title: "Authentic curriculum",
    description: "Correct Aqeedah, basic Fiqh, Qur'an with Tajweed, Duas, and Adab.",
    icon: BookOpen,
  },
  {
    title: "Safe online classes",
    description: "A supportive environment for girls and children, learning from home.",
    icon: ShieldCheck,
  },
  {
    title: "Verified certificates",
    description: "Earn certificates with unique IDs and online verification.",
    icon: Trophy,
  },
  {
    title: "Duroos of 'Ulama",
    description: "Regular sittings with renowned Salafi 'Ulama and 'Alimat.",
    icon: Users,
  },
];

const testimonials = [
  {
    name: "Student Learner",
    text: "The course flow feels clear and disciplined. Each lecture naturally leads into revision and assessment.",
  },
  {
    name: "Parent Feedback",
    text: "The dashboard makes progress visible and gives confidence that learning is being tracked properly.",
  },
  {
    name: "Teacher Review",
    text: "Manual checking and structured quizzes help maintain academic quality while still keeping the system simple.",
  },
];

const awards = [
  "Qualified Salafi teachers",
  "Qur'an & Tajweed",
  "4-year 'Alimiyyah program",
  "Safe online environment",
];

export default async function Home() {
  const session = await getServerSession(authOptions);

  return (
    <main>
      <section className="relative overflow-hidden border-b border-white/70 dark:border-white/10">
        <div className="absolute inset-0 bg-[linear-gradient(115deg,#fff9ee_0%,#f7f0e3_44%,#dfeee8_100%)] dark:bg-[linear-gradient(115deg,#10201c_0%,#0b1714_48%,#123329_100%)]" />
        <div className="absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-accent/18 blur-3xl" />
        <div className="relative mx-auto grid min-h-[82vh] max-w-6xl items-center gap-10 px-6 py-16 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/70 px-4 py-2 text-sm font-medium text-ink-soft shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/10">
              <Sparkles className="size-4 text-accent" />
              Online Islamic Institute
            </div>
            <h1 className="max-w-4xl text-5xl font-semibold leading-[1.04] tracking-tight text-foreground md:text-7xl">
              Authentic Islamic learning for Muslim girls and children.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground md:text-xl">
              {siteConfig.name} teaches the Qur&apos;an, Tajweed, sound Aqeedah,
              and Islamic manners in a safe online environment, upon the
              understanding of the Salaf-us-Saliheen.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild>
                <Link href="/courses">
                  Explore Courses <ArrowRight className="size-4" />
                </Link>
              </Button>
              {session?.user ? (
                <Button asChild variant="outline">
                  <Link href="/post-login">
                    <CirclePlay className="size-4" />
                    Go to Dashboard
                  </Link>
                </Button>
              ) : (
                <Button asChild variant="outline">
                  <Link href="/login">
                    <CirclePlay className="size-4" />
                    Login
                  </Link>
                </Button>
              )}
            </div>
            <div className="mt-10 grid max-w-2xl gap-3 text-sm text-muted-foreground sm:grid-cols-3">
              <p className="flex items-center gap-2">
                <BadgeCheck className="size-4 text-primary" />
                Live Zoom classes
              </p>
              <p className="flex items-center gap-2">
                <BadgeCheck className="size-4 text-primary" />
                Qur&apos;an with Tajweed
              </p>
              <p className="flex items-center gap-2">
                <BadgeCheck className="size-4 text-primary" />
                Verified certificates
              </p>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/80 bg-white/70 p-4 shadow-[0_30px_80px_rgb(16_32_28/0.16)] backdrop-blur-xl dark:border-white/10 dark:bg-white/10">
            <div className="rounded-[1.5rem] bg-[#10201c] p-6 text-white dark:bg-[#07110f]">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm text-white/56">Institute dashboard</p>
                  <h2 className="mt-2 text-2xl font-semibold">
                    Courses, progress, and certificates in one place.
                  </h2>
                </div>
                <span className="flex size-12 items-center justify-center rounded-md bg-accent text-accent-foreground">
                  <GraduationCap className="size-6" />
                </span>
              </div>

              <div className="mt-8 grid gap-4">
                {[
                  ["Active courses", "03"],
                  ["Student progress", "Tracked"],
                  ["Certificate status", "Verified"],
                ].map(([label, value]) => (
                  <div
                    className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.06] p-4"
                    key={label}
                  >
                    <span className="text-sm text-white/70">{label}</span>
                    <span className="font-semibold text-accent">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-7 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
              Courses
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight">
              Our Courses
            </h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              Tafsir of selected Surahs, foundational Aqeedah texts, and a
              structured &lsquo;Alimiyyah program &mdash; open to sisters and
              children.
            </p>
          </div>
          <Link className="text-sm font-semibold text-primary" href="/courses">
            All courses
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {liveCourses.map((course) => (
            <Card className="overflow-hidden" key={course.title}>
              <div className="h-2 bg-gradient-to-r from-primary via-accent to-[#5c8fbd]" />
              <CardHeader>
                <div className="mb-2 inline-flex w-fit items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  <CalendarDays className="size-3.5" />
                  {course.status}
                </div>
                <CardTitle>{course.title}</CardTitle>
                <p className="text-sm text-muted-foreground">{course.duration}</p>
              </CardHeader>
              <CardContent>
                <p className="mb-5 text-sm leading-6 text-muted-foreground">
                  {course.description}
                </p>
                <Button asChild variant="outline">
                  <Link href="/courses">View details</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-[#10201c] py-16 text-white dark:bg-[#07110f]">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
              Institute Details
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
              Built for serious learning, not just video watching.
            </h2>
            <p className="mt-5 leading-7 text-white/68">
              Our curriculum is designed for disciplined study: attend live
              classes, watch detailed lectures, complete assignments, and earn 
              your degree through a clear academic path.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {instituteDetails.map((item) => (
              <div
                className="rounded-lg border border-white/10 bg-white/[0.06] p-5"
                key={item.title}
              >
                <item.icon className="size-5 text-accent" />
                <h3 className="mt-4 font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/64">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-6 py-16 lg:grid-cols-[1fr_1fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
            About
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">
            Nurturing young hearts upon authentic Islamic knowledge.
          </h2>
          <Link
            className="mt-4 inline-flex text-sm font-semibold text-primary"
            href="/about"
          >
            Read more about us
          </Link>
        </div>
        <div className="space-y-5 text-base leading-8 text-muted-foreground">
          <p>
            Route to Jannah Institute is an online platform for Muslim girls and
            children, teaching correct Aqeedah, basic Fiqh, Qur&apos;an with
            Tajweed, Duas, Adab, and essential Islamic manners.
          </p>
          <p>
            Our qualified Salafi teachers come from well-known Islamic Madaris,
            and we regularly host duroos of renowned Salafi &lsquo;Ulama and
            &lsquo;Alimat for students and parents alike.
          </p>
          <div className="grid gap-3 pt-2 sm:grid-cols-2">
            <p className="flex items-center gap-2 rounded-md bg-white/60 px-3 py-2 text-sm dark:bg-white/10">
              <Users className="size-4 text-primary" />
              Qualified Salafi teachers
            </p>
            <p className="flex items-center gap-2 rounded-md bg-white/60 px-3 py-2 text-sm dark:bg-white/10">
              <ShieldCheck className="size-4 text-primary" />
              Safe online environment
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div className="mb-7">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
            Testimonials
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight">
            What learners and reviewers appreciate
          </h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name}>
              <CardHeader>
                <Quote className="size-5 text-accent" />
                <CardTitle>{testimonial.name}</CardTitle>
              </CardHeader>
              <CardContent>{testimonial.text}</CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-[1.5rem] border border-white/80 bg-white/70 p-6 shadow-[0_30px_80px_rgb(16_32_28/0.12)] backdrop-blur dark:border-white/10 dark:bg-white/10 md:p-8">
          <div className="mb-7 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
                Awards and Trust
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight">
                Built with credibility from the beginning
              </h2>
            </div>
            <Award className="hidden size-10 text-accent md:block" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {awards.map((award) => (
              <div
                className="rounded-lg border border-border bg-card/80 p-4 text-sm font-medium"
                key={award}
              >
                <BadgeCheck className="mb-3 size-5 text-primary" />
                {award}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
