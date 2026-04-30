# Architecture

## Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- shadcn-style local UI components
- Auth.js / NextAuth
- PostgreSQL
- Prisma ORM
- Razorpay
- Ubuntu + Nginx + Cloudflare for production

## Application Shape

The project uses a single Next.js application for:

- Public website
- Student LMS portal
- Teacher portal
- Admin portal
- API routes

This keeps the first version simple and fast to ship. Later, heavy background
jobs such as email, certificate generation, and video processing can be moved
to workers.

## Request Flow

```txt
Browser
  -> Next.js route/page
  -> Server/API route when data changes
  -> Auth.js session check if protected
  -> Prisma
  -> PostgreSQL
```

Payment flow:

```txt
Student checkout
  -> /api/payments/razorpay/order
  -> Razorpay checkout
  -> /api/payments/razorpay/webhook
  -> Payment/enrollment update in database
```

Auth flow:

```txt
Register
  -> /api/auth/register
  -> hash password with bcrypt
  -> store user as STUDENT
  -> login with Auth.js credentials

Login
  -> Auth.js credentials provider
  -> compare bcrypt hash
  -> issue JWT session
  -> /post-login
  -> redirect by role
  -> middleware protects role routes
```

## Role Boundaries

- `STUDENT`: dashboard, enrolled courses, lectures, quizzes, grades, certificates.
- `TEACHER`: assigned courses, student progress, manual checking.
- `ADMIN`: courses, lectures, quizzes, students, teachers, payments.
- `SUPER_ADMIN`: future top-level owner role.

Role home routes:

- `STUDENT`: `/dashboard`
- `TEACHER`: `/teacher`
- `ADMIN`: `/admin`
- `SUPER_ADMIN`: `/admin`

## Admin Course Management

Course management uses server actions under:

```txt
src/app/(admin)/admin/courses/actions.ts
```

Admin course routes are server-rendered and backed by Prisma:

- `/admin/courses`
- `/admin/courses/new`
- `/admin/courses/[courseId]/edit`
- `/admin/courses/[courseId]/materials`

The materials route writes to:

- `Module`
- `Lecture`
- `LiveSession`

YouTube video references and material URLs are stored on `Lecture`.
Zoom live session links are stored on `LiveSession`.

## Admin User Management

Teacher and student management uses server actions under:

```txt
src/app/(admin)/admin/users/actions.ts
```

Teacher management routes:

- `/admin/teachers`
- `/admin/teachers/new`
- `/admin/teachers/[teacherId]`

Student management routes:

- `/admin/students`
- `/admin/students/new`
- `/admin/students/[studentId]`

Teachers are assigned to courses through `Course.teacherId`. Students are
assigned through `Enrollment` records. Admin password resets replace the
stored `User.passwordHash` with a new bcrypt hash.

## Article Management

Articles and Q&A content use the `BlogPost` model.

Admin routes:

- `/admin/articles`
- `/admin/articles/new`
- `/admin/articles/[articleId]/edit`

Public routes:

- `/blog`
- `/blog/[slug]`

Only published articles are shown publicly.

## Live Sessions

Live sessions support:

- group course sessions
- individual student sessions
- Zoom links
- start and end times
- scheduled/live/completed/cancelled status

Individual sessions are linked to a specific enrolled student through
`LiveSession.studentId`.

## Payment Management

Payments are stored in `Payment` and managed at `/admin/payments`.

Payment records can be:

- listed by admin
- manually marked pending, paid, failed, or refunded
- annotated with validation notes
- verified automatically from Razorpay webhook events

The Razorpay order route creates a `Payment` record with `PENDING` status.
The webhook route marks captured payments as `PAID` and failed payments as
`FAILED`.

## Security Principles

- No passwords in URLs.
- Passwords stored only as bcrypt hashes.
- Role-based route protection with middleware.
- Admin creates teachers and students.
- Public certificate verification exposes only safe certificate data.
- Razorpay webhook signatures must be verified before trusting payment events.
