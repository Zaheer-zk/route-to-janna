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

## Dependency Upgrades

### 2026-05-18

Upgraded (patch/minor, no breaking changes):

- `next` 16.2.4 -> 16.2.6
- `react` and `react-dom` 19.2.4 -> 19.2.6
- `eslint-config-next` 16.2.4 -> 16.2.6
- `tailwindcss` and `@tailwindcss/postcss` 4.2.4 -> 4.3.0
- `tailwind-merge` 3.5.0 -> 3.6.0
- `lucide-react` 1.14.0 -> 1.16.0
- `zod` 4.3.6 -> 4.4.3
- `tsx` 4.21.0 -> 4.22.1
- `@types/node` 20.19.39 -> 20.19.41

Held back (major versions with breaking changes, see `AGENTS.md`):

- `eslint` 9 -> 10
- `typescript` 5 -> 6
- `@types/node` 20 -> 25

Security:

- `npm audit fix` resolved a high-severity `fast-uri` advisory and several
  `hono` advisories (transitive Prisma build dependencies).
- 6 moderate `postcss` advisories remain inside the copy of `postcss` bundled
  in `next`; they are only fixable by downgrading `next`, so they are left in
  place until Next ships a patched release. Do not run `npm audit fix --force`.

Verified after upgrade: `npm run lint`, `npx tsc --noEmit`, and
`npm run build` all pass.

## Institute Content

### 2026-05-19

Added real Route to Jannah Institute content:

- Renamed the platform to "Route to Jannah Institute" across the UI, page
  metadata, certificate template, seed data, and documentation.
- New public `/about` page with the institute introduction and founder
  introduction.
- New public `/teachers` page listing the seven qualified Salafi teachers and
  their qualifications.
- Site footer now shows the institute email, phone, location, and social media
  links (WhatsApp channel and group, Instagram, Facebook, YouTube).
- Header and footer navigation now include About and Teachers links.
- Homepage copy updated to reflect the institute mission and real courses.
- Seeded 9 courses via `prisma/seed/courses.ts` (`npm run db:seed:courses`):
  five Surah Tafsir courses (Al-Fatihah, Al-Mulk, Ar-Rahman, Al-Waqi'ah,
  An-Noor), Al-Qawa'id al-Arba', Usool al-Thalatha, Apna Aqeeda, and a
  Personality Development Course.
- Public course pages now linkify lecture material URLs (YouTube playlists and
  exam forms) and display "Free" for zero-price courses.
- The lecture player shows an "Open Lesson Material" action when a lecture has
  external material instead of an embedded video.

Institute contact: routetojannahinstituteofficial@gmail.com,
+91 89558 76511, Rajasthan, India.

## Free Course Enrollment & Teacher Seeding

### 2026-05-19

- Free courses (`priceInr` 0) now skip the payment page. Clicking
  "Enroll for Free" records the enrollment and a zero-amount invoice via the
  new `enrollInFreeCourse` server action.
- New `/courses/[slug]/enrolled` page shows the enrollment invoice details
  (invoice number, date, course, "Paid" status, ₹0 amount) with a back button
  and links to Courses and My Courses.
- Paid courses are unchanged and still use the `/checkout` flow.
- Seeded the 7 institute teachers as `TEACHER` user accounts via
  `prisma/seed/teachers.ts` (`npm run db:seed:teachers`) so they appear in the
  admin teacher list. Login emails are placeholders on `@routetojannah.test`
  and should be updated to real addresses.

## Site-wide Back Buttons & Fixes

### 2026-05-19

- `SimplePage` now renders a back button on every page that uses it, so all
  content pages (public, student, teacher, admin) have a consistent back
  button. The home page is intentionally excluded.
- Removed 20 now-duplicate manual back buttons; added a back button to the
  certificate verification search page.
- Fixed a hydration warning by adding `suppressHydrationWarning` to `<body>`
  in the root layout (browser extensions inject attributes there before React
  hydrates, which is harmless but triggered the warning).
