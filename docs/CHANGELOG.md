# Changelog

## Current Foundation

Added:

- Next.js App Router project.
- React + TypeScript.
- Tailwind CSS.
- shadcn-style local UI primitives:
  - Button
  - Card
  - Input
- Root layout.
- Global navbar.
- Global footer.
- Home page.

## LMS Pages

Added public pages:

- `/`
- `/courses`
- `/courses/[slug]`
- `/blog`
- `/donate`
- `/verify/[certificateId]`
- `/checkout`

Added student pages:

- `/dashboard`
- `/my-courses`
- `/learn/[courseId]/[lectureId]`
- `/grades`
- `/certificates`

Added teacher pages:

- `/teacher`
- `/teacher/login`

Added admin pages:

- `/admin`
- `/admin/login`
- `/admin/courses`
- `/admin/courses/new`
- `/admin/lectures`
- `/admin/quizzes`
- `/admin/students`
- `/admin/students/new`
- `/admin/teachers`
- `/admin/teachers/new`
- `/admin/payments`

## Authentication

Added:

- Auth.js / NextAuth.
- Credentials login.
- Student registration API.
- bcrypt password hashing.
- Role stored in JWT session.
- Logout button in header.
- Auth provider.
- Route middleware.
- Admin user creation API.

## Database

Added:

- Prisma.
- PostgreSQL datasource.
- Prisma adapter for PostgreSQL.
- Models for users, courses, lectures, quizzes, payments, certificates, and blog posts.

## Payments

Added:

- Razorpay package.
- Razorpay client helper.
- Razorpay order API.
- Razorpay webhook route with signature verification.

## Documentation

Added:

- Project docs index.
- Architecture docs.
- Feature docs.
- Route docs.
- Auth and credentials docs.
- Database docs.
- Payment docs.
- Deployment docs.
- Folder structure docs.
- Ubuntu deployment docs.

## Docker

Added:

- `Dockerfile`
- `docker-compose.yml`
- `docker-compose.dev.yml`
- `.dockerignore`
- Docker npm scripts
- Docker documentation
