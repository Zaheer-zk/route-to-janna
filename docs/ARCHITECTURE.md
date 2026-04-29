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
  -> middleware protects role routes
```

## Role Boundaries

- `STUDENT`: dashboard, enrolled courses, lectures, quizzes, grades, certificates.
- `TEACHER`: assigned courses, student progress, manual checking.
- `ADMIN`: courses, lectures, quizzes, students, teachers, payments.
- `SUPER_ADMIN`: future top-level owner role.

## Security Principles

- No passwords in URLs.
- Passwords stored only as bcrypt hashes.
- Role-based route protection with middleware.
- Admin creates teachers and students.
- Public certificate verification exposes only safe certificate data.
- Razorpay webhook signatures must be verified before trusting payment events.
