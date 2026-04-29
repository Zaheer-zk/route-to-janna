# Folder Structure

This project is a custom LMS built with Next.js, React, TypeScript, PostgreSQL,
Prisma, Auth.js, Tailwind, shadcn-style components, and Razorpay.

```txt
src/app
  (public)/
    courses/                  Public course list and course detail pages
    blog/                     Islamic articles and Q&A content
    donate/                   Donation page with non-zakat disclaimer
    verify/[certificateId]/   Public certificate verification
  (auth)/
    login/                    Login page
    register/                 Student registration
    forgot-password/          Password reset entry
  (student)/
    dashboard/                Student overview
    my-courses/               Enrolled courses and lecture modules
    learn/[courseId]/[lectureId]/
                               Lecture player and quiz unlock flow
    grades/                   Quiz and assessment results
    certificates/             Download issued certificates
  (admin)/
    admin/                    Admin dashboard
    admin/courses/            Course management
    admin/lectures/           Lecture and material management
    admin/quizzes/            Quiz builder and manual checking
    admin/students/           Student access and progress
    admin/payments/           Payments, donations, orders
  (teacher)/
    teacher/                  Teacher review dashboard
  api/
    auth/[...nextauth]/       Auth.js route
    payments/razorpay/        Razorpay order and webhook endpoints
    certificates/verify/      Certificate verification API

src/components
  layout/                     Reusable page layout components
  ui/                         shadcn-style base UI components

src/config
  site.ts                     Site-level public config

src/features
  auth/ courses/ payments/ certificates/ quizzes/ users/
                              Future domain-specific business logic

src/lib
  auth.ts                     Auth.js configuration
  db.ts                       Prisma client singleton
  razorpay.ts                 Razorpay client factory
  utils.ts                    Shared utility helpers

prisma
  schema.prisma               PostgreSQL data model for the LMS
```

Keep new code inside the matching feature/domain folder. Shared UI stays in
`src/components`, and server-only integration helpers stay in `src/lib` or
`src/server`.
