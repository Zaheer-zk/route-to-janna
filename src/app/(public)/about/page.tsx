import type { Metadata } from "next";
import Link from "next/link";
import { BookMarked, BookOpen, GraduationCap, Heart, ScrollText, Users } from "lucide-react";

import { SimplePage } from "@/components/layout/simple-page";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "About",
  description:
    "Route to Jannah Institute is an online Islamic learning platform for Muslim girls and children, built on the Qur'an and Sunnah upon the understanding of the Salaf-us-Saliheen.",
};

const instituteIntro = [
  "Route to Jannah Institute is an online Islamic learning platform specially designed for Muslim girls and children. Our mission is to nurture young hearts upon the pure teachings of Islam, based on the Qur'an and Sunnah according to the understanding of the Salaf-us-Saliheen.",
  "We aim to build strong Islamic foundations in our students by teaching correct Aqeedah, basic Fiqh, Qur'an reading with Tajweed, Duas, Adab, and essential Islamic manners.",
  "Along with this, we regularly conduct Duroos of renowned Salafi 'Ulama and 'Alimat, giving our students and parents direct access to authentic knowledge from people of sound 'Aqeedah and Manhaj. We also offer a structured 4-year 'Alimiyyah program for ladies (online), specially designed for sisters who wish to seek deep Islamic knowledge while remaining in their homes.",
  "Our teaching team consists of qualified Salafi teachers from well-known Islamic Madaris such as Jami'ah Islamiyyah Sanabil, Madrasah Umm-e-Salamah Al-Athariyyah, Muhammadiyah Mansurah (Malegaon), and Bangalore, ensuring authenticity, clarity, and trust in every lesson delivered.",
  "Our classes are conducted online in a safe and supportive environment, making it easy for parents to provide authentic Islamic education to their daughters and children from the comfort of their homes.",
  "At Route to Jannah Institute, we believe that guiding a child upon the straight path today is a means of success in both Dunya and Akhirah tomorrow.",
];

const founderIntro = [
  "Route to Jannah Institute was founded by Taskeen Behlim from Ratangarh, Rajasthan. She is a sincere student of knowledge with a deep passion for Islam and a strong desire to help Muslim sisters and children learn the Deen correctly according to the Manhaj of the Salaf-us-Saliheen.",
  "She has completed various Islamic courses, including Tajweed and short Islamic diplomas, and continues her journey of seeking knowledge with dedication and humility. Her vision is to make authentic Islamic education accessible to sisters and children who may not have the opportunity to study in traditional madaris.",
  "Route to Jannah Institute is run under the supervision and guidance of qualified Salafi 'Alimah and Fazilah teachers, ensuring that all teachings remain sound, authentic, and in accordance with the Qur'an and Sunnah upon the understanding of the Salaf.",
  "Through this institute, Taskeen Behlim aims to serve the Ummah by creating a safe, structured, and trustworthy platform where girls and children can grow upon correct 'Aqeedah, sound knowledge, and beautiful Islamic character.",
];

const focusAreas = [
  {
    title: "Correct Aqeedah",
    description: "Sound creed based on the Qur'an and Sunnah upon the Salafi understanding.",
    icon: Heart,
  },
  {
    title: "Qur'an with Tajweed",
    description: "Proper Qur'an reading and recitation with the rules of Tajweed.",
    icon: BookOpen,
  },
  {
    title: "Basic Fiqh & Adab",
    description: "Essential jurisprudence, Duas, manners, and Islamic character.",
    icon: ScrollText,
  },
  {
    title: "Duroos of 'Ulama",
    description: "Regular sittings with renowned Salafi 'Ulama and 'Alimat.",
    icon: Users,
  },
];

export default function AboutPage() {
  return (
    <SimplePage
      title="About Route to Jannah Institute"
      description="An online Islamic institute nurturing Muslim girls and children upon authentic knowledge, sound Aqeedah, and beautiful character."
    >
      <div className="flex flex-col gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Our Institute</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-base leading-8 text-muted-foreground">
            {instituteIntro.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </CardContent>
        </Card>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {focusAreas.map((area) => (
            <div
              className="rounded-lg border border-border bg-card/80 p-5"
              key={area.title}
            >
              <area.icon className="size-5 text-primary" aria-hidden="true" />
              <h3 className="mt-4 font-semibold">{area.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {area.description}
              </p>
            </div>
          ))}
        </div>

        <Card className="border-primary/30 bg-primary/[0.04]">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-full bg-primary/14">
                <GraduationCap className="size-5 text-primary" aria-hidden="true" />
              </div>
              <CardTitle>4-Year &lsquo;Alimiyyah Program for Ladies (Online)</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="text-base leading-8 text-muted-foreground">
            <p>
              A structured online &lsquo;Alimiyyah program specially designed for
              sisters who wish to seek deep Islamic knowledge while remaining in
              the comfort and safety of their homes, taught by qualified Salafi
              &lsquo;Alimah and Fazilah teachers.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-full bg-accent/15">
                <BookMarked className="size-5 text-accent" aria-hidden="true" />
              </div>
              <CardTitle>Our Founder</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4 text-base leading-8 text-muted-foreground">
            {founderIntro.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </CardContent>
        </Card>

        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/courses">Browse Courses</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/teachers">Meet Our Teachers</Link>
          </Button>
        </div>
      </div>
    </SimplePage>
  );
}
