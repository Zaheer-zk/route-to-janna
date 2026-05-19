import type { Metadata } from "next";
import { GraduationCap } from "lucide-react";

import { SimplePage } from "@/components/layout/simple-page";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Teachers",
  description:
    "Meet the qualified Salafi 'Alimah and Fazilah teachers of Route to Jannah Institute.",
};

type Teacher = {
  name: string;
  qualification: string;
  role: string;
  bio: string;
};

const teachers: Teacher[] = [
  {
    name: "Mohammadi Soheba Tabassum",
    qualification: "Aalima Fazila",
    role: "Quran & Islamic Studies Teacher",
    bio: "Mohammadi Soheba Tabassum completed her Molwiyat, Aalimiyat, and Fazilat from Kulliya Aisha Siddiqua, Jamia Mansoora, Malegaon. She began her early Islamic education with Nazra Quran and Urdu reading at her local mosque, alongside her primary schooling. She has been serving as a teacher at Route to Jannah Institute for the past three years, teaching Quran, Islamic Studies, and basic Urdu education with dedication and sincerity.",
  },
  {
    name: "Sumaiya Nosheen Al Athari Al Siddiqi",
    qualification: "Aalima Fazila",
    role: "Islamic Studies Teacher",
    bio: "Sumaiya Nosheen Al Athari Al Siddiqi completed her Aalimiyat from Madrasa Umm Salamah Al Athariyah Lil Banat, Hyderabad, in 2016, and later completed her Fazilat from Darul Khair, Bangalore, in 2023. She has several years of offline teaching experience and served at Jamiyatun Najah Lil Banat, Shahpur, Karnataka, from 2016 to 2025. She is dedicated to providing authentic Islamic education and helping students grow in knowledge and character through a simple and effective teaching approach.",
  },
  {
    name: "Yasmeen Farwa Mohammadi Siddiqi",
    qualification: "Aalima Fazila",
    role: "Islamic Studies Teacher",
    bio: "Yasmeen Farwa Mohammadi Siddiqi completed her Aalimiyat from Jamia Muhammadiya Mansoora, Bangalore, in 2008. She later obtained her Fazilat certification in 2023 from the online institute Markaz Darul Khair. Currently, she is continuing her higher Islamic studies in Kulliyat al-Shariah (Specialization in Islamic Sciences) at Markaz Darul Khair. Alongside her studies, she is actively engaged in both offline and online teaching services, contributing to Islamic education with dedication and sincerity.",
  },
  {
    name: "Varda Taiyebati",
    qualification: "Aalima Fazila",
    role: "Quran & Islamic Studies Teacher",
    bio: "Varda Taiyebati completed her Aalimiyat from Madarsa Jamiya-Tut-Taiyebat, Kanpur, in 2021, and later obtained her Fazilat from Kulliyah Ayesha Siddiqua, Markaz Darul Khair, Bangalore, in 2025. She also completed her Graduation from Halim Muslim Post Graduate Degree College, Kanpur, in 2024, and is currently pursuing a Master's degree in Arabic Literature from Maulana Azad National Urdu University, Hyderabad. She is actively serving as an online teacher at Route to Jannah Institute and Madarsa Iman Lil Banat, Andhra Pradesh, along with conducting online and offline duroos. Through her teaching, she strives to make Islamic education accessible, engaging, and beneficial for students.",
  },
  {
    name: "Ayesha Jameeluddin",
    qualification: "Aalima Fazila",
    role: "Islamic Studies Teacher",
    bio: "Ayesha Jameeluddin belongs to the state of Tamil Nadu, South India, where she completed her matriculation. She later pursued her Islamic education at the well-known institution Jamia Muhammadiya, Bangalore, Karnataka, where she completed a two-year Diniyat course followed by a four-year Aalimiyat program. She further completed her Fazilat from Darul Khair, Bangalore, and also participated in various advanced Islamic courses and academic programs, including Hifz al-Mutun from Madinah, Uloom al-Shariyah courses from Egypt, and scholarly competitions conducted in Makkah al-Mukarramah. In addition, she attended the Dawrah Tadribiyyah organized by Darul Huda, Udupi, and regularly takes part in educational seminars, lectures, and scholarly programs to continue enhancing her knowledge and teaching skills. Alongside her studies, she has been actively involved in teaching for the past three years. She previously served as a teacher at Kulliyah Banatul Muslimeen, Tamil Nadu, and is currently providing online teaching services at Route to Jannah Institute (Rajasthan), Darul Aman, and Darul Iman, Andhra Pradesh.",
  },
  {
    name: "Safiya Ghouri Sanabili",
    qualification: "Aalima Fazila",
    role: "Islamic Studies Teacher",
    bio: "Safiya Ghouri Sanabili completed her early education through an English-medium school before pursuing Islamic studies at Jamia Islamia Sanabil (Ayesha Siddiqua Shariah College), New Delhi, where she successfully completed her Aalimiyat and Fazilat. Currently, she is pursuing her M.A. from Maulana Azad National Urdu University while actively serving in the field of Islamic education. She is associated with Route to Jannah Institute and Madrasa Huda Lil Banaat, where she is engaged in teaching and educational services. Alongside this, she also conducts regular online and offline duroos and educational sessions.",
  },
  {
    name: "Umme Atiya Ansari Mohammadi",
    qualification: "Aalima Fazila",
    role: "Islamic Studies Teacher & Coordinator",
    bio: "Umme Atiya Ansari Mohammadi completed her early education at Majlise Millia Islamia, Bangalore. She later pursued an eight-year Aalimiyat and Fazilat program from Jamia Mohammadiya Mansoora, Bangalore. She also completed her B.Ed in English Medium and has experience teaching in institutions such as Global School, Bangalore, and Alfa English Medium School, Adoni. She has been actively involved in online Islamic education, teaching Aalimiyat, Fazilat, Tajweed, Tafseer, and Tarbiyati courses. For the past three years, she has been serving as an Aalimiyat instructor at Route to Jannah Institute. In addition, she is also serving as the Coordinator of Muhammadiyah Academy, Yemmiganur, Andhra Pradesh.",
  },
];

function initials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export default function TeachersPage() {
  return (
    <SimplePage
      title="Our Teachers"
      description="Route to Jannah Institute is taught by qualified Salafi 'Alimah and Fazilah teachers from well-known Islamic Madaris, ensuring authenticity, clarity, and trust in every lesson."
    >
      <div className="grid gap-5">
        {teachers.map((teacher) => (
          <Card key={teacher.name}>
            <CardHeader>
              <div className="flex items-start gap-4">
                <span
                  aria-hidden="true"
                  className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary/12 text-sm font-semibold text-primary"
                >
                  {initials(teacher.name)}
                </span>
                <div className="min-w-0">
                  <h2 className="text-lg font-semibold leading-tight text-foreground">
                    {teacher.name}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-primary">
                    {teacher.role}
                  </p>
                  <span className="mt-2 inline-flex w-fit items-center gap-1.5 rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent-foreground">
                    <GraduationCap className="size-3.5 text-accent" aria-hidden="true" />
                    {teacher.qualification}
                  </span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="leading-7 text-muted-foreground">{teacher.bio}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </SimplePage>
  );
}
