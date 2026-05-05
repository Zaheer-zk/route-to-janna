# Changelog

## Current Foundation

Added:

- Next.js App Router project.
- React + TypeScript.
- Tailwind CSS.
- Poppins app typography through Next font loading.
- Reusable back button for detail and form pages.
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
- `/profile`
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
- Role-based `/post-login` redirect.
- Auth pages redirect logged-in users to their role home.
- Middleware redirects wrong-role users to their correct dashboard.

## Role Dashboards

Added:

- Database-backed student dashboard.
- Database-backed teacher dashboard with assigned courses and upcoming classes.
- Database-backed admin dashboard with platform counts.
- Navbar profile/dashboard link based on logged-in user role.

## Fixes

Fixed:

- Theme switcher hydration mismatch by rendering a stable placeholder until the browser theme is available.
- Removed `next-themes` runtime provider to avoid script-tag render warnings in Next.js 16.
- Prisma dev singleton now invalidates after schema changes so HMR does not keep an old client without new models.
- Course create/update validation now accepts short non-empty summaries and descriptions instead of throwing a Zod overlay.

## Validation UX

Added:

- Reusable dynamic-island alert component for form validation feedback.
- Course create/update forms now return structured server validation errors.
- Course field errors now render inline instead of crashing into the Next.js dev overlay.
- Course material forms now return structured validation errors for modules, lectures, and live sessions.
- Article forms now return structured field validation errors.
- Teacher/student management forms now return structured field validation errors.
- Payment validation forms now return structured field validation errors.
- Login, registration, forgot password, and admin-created user forms now show client-side field validation before API calls.

## Loading UX

Added:

- Global API loading provider that tracks browser `fetch` requests and shows a floating processing indicator.
- Shared server-action submit button that disables during submit and shows a spinner.
- Route-level loading screen for page transitions.
- Logout loading state in the navbar.
- Async auth and admin-create-user forms now keep submitting state active until navigation or completion, and recover cleanly on failures.
- Dynamic-island alerts now dismiss by action state token, so repeated identical validation messages can appear on repeated submissions.
- Dynamic-island alerts and API loading indicators now animate open from a compact pill to full size.
- Dynamic-island alerts and API loading indicators now share one top-center root position.
- Dynamic-island overlays now render through `document.body` portals so page/form layout cannot pull them away from viewport center.
- Client API forms now use an immediate submission lock to prevent duplicate rapid-click requests.
- Shared server-action submit buttons expose pending state with `aria-busy` and disabled state.

## Student Profile

Added:

- Protected `/profile` route.
- Server-rendered profile details from session user.
- Enrolled course list from Prisma enrollments.
- Empty state for students without enrollments.

## Admin Course Management

Added:

- Database-backed `/admin/courses` list.
- Course creation form connected to Prisma.
- Course update page.
- Course materials page.
- Module creation.
- Lecture creation with description, material URL, and YouTube reference.
- Teacher assignment on course form.
- Live session creation with Zoom links.
- Group and individual session support.

## Admin Teacher And Student Management

Added:

- Database-backed `/admin/teachers` list.
- Teacher detail page.
- Teacher profile update form.
- Teacher password reset form.
- Teacher course assignment.
- Database-backed `/admin/students` list.
- Student detail page.
- Student profile update form.
- Student password reset form.
- Student course enrollment.
- Enrollment/progress display for students.

## Article Management

Added:

- Database-backed public `/blog` list.
- Public article detail page.
- Admin `/admin/articles` list.
- Article create page.
- Article edit page.
- Publish/unpublish support.

## Database

Added:

- Prisma.
- PostgreSQL datasource.
- Prisma adapter for PostgreSQL.
- Models for users, courses, lectures, quizzes, payments, certificates, and blog posts.
- `LiveSession` model.
- `CertificateTemplate` model.
- Payment validation fields.
- Seed script for super admin, admin, teacher, and student users.

## Certificates

Added:

- Admin certificate template editor at `/admin/certificates/template`.
- Dynamic certificate background image URL.
- Admin-managed certificate institute name, title, body text, footer note, signer, and accent color.
- Student certificate generation after course completion.
- Student certificate view/download page.
- Public verification page connected to certificate records.

## Payments

Added:

- Razorpay package.
- Razorpay client helper.
- Razorpay order API.
- Razorpay webhook route with signature verification.
- Payment record creation from Razorpay order API.
- Webhook payment status updates.
- Admin payment list.
- Manual payment validation/status updates.
- Payment validation notes.

## Live Sessions

Added:

- Course live session creation from course materials page.
- Dedicated `/admin/live-classes` management page.
- Live class create page.
- Live class edit page.
- Live class filters by course, status, and type.
- Live class cancel action that keeps the session record.
- Group session support.
- Individual student session support.
- Individual sessions validate that the selected student is enrolled in the selected course.
- Student `/live-classes` page with Zoom links gated until 15 minutes before start.
- Teacher `/teacher/live-classes` page with assigned class Zoom access.
- Student and teacher dashboards now hide cancelled/completed sessions from upcoming lists.
- Zoom link, date/time, course, student, type, and status storage.
- Field-level validation for live class create and edit forms.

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
