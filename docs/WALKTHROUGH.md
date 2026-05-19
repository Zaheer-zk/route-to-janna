# Route to Jannah Institute LMS — Project Exploration

## Overview

**Route to Jannah Institute** is a custom, open-source **Learning Management System (LMS)** built for an Alimiyat (Islamic studies) institute. It's a full-stack Next.js 16 application serving four user roles through a single codebase: **public visitors**, **students**, **teachers**, and **admins**.

> [!NOTE]
> The project is at an early stage (3 commits on `main`), but already has a substantial feature set with ~123 TypeScript/TSX source files and a rich Prisma schema.

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | Next.js 16.2.4 (App Router) |
| **Language** | TypeScript 5 |
| **UI** | React 19.2, Tailwind CSS 4, Poppins font, shadcn-style components |
| **Auth** | NextAuth v4 (credentials provider, JWT sessions, bcrypt) |
| **Database** | PostgreSQL via Prisma 7.8 (`@prisma/adapter-pg`) |
| **Payments** | Razorpay (order creation + webhook) |
| **Certificates** | `@react-pdf/renderer`, `qrcode` |
| **Validation** | Zod 4 |
| **Deployment** | Docker (multi-stage), Docker Compose, Ubuntu + Nginx + Cloudflare ready |

---

## Database Schema (Prisma)

The schema lives in [schema.prisma](file:///Users/zaheerkhan/Shared/P-p/route-to-janna/prisma/schema.prisma) and defines **15 models** with **8 enums**:

### Enums
`UserRole` (SUPER_ADMIN, ADMIN, TEACHER, STUDENT) · `CourseStatus` · `EnrollmentStatus` · `PaymentStatus` · `QuestionType` · `CertificateStatus` · `LiveSessionType` · `LiveSessionStatus`

### Core Models

```mermaid
erDiagram
    User ||--o{ Enrollment : has
    User ||--o{ QuizAttempt : takes
    User ||--o{ Certificate : earns
    User ||--o{ Payment : makes
    User ||--o{ Course : "teaches (TeacherCourses)"
    Course ||--o{ Module : contains
    Course ||--o{ Enrollment : has
    Course ||--o{ LiveSession : hosts
    Course ||--o{ Payment : for
    Module ||--o{ Lecture : contains
    Lecture ||--o| Quiz : has
    Lecture ||--o{ LectureProgress : tracks
    Quiz ||--o{ Question : has
    Quiz ||--o{ QuizAttempt : has
    LiveSession }o--o| User : "individual student"
```

| Model | Purpose |
|---|---|
| `User` | All users (student/teacher/admin), bcrypt password hash, role enum |
| `Account` / `Session` / `VerificationToken` | NextAuth adapter tables |
| `Course` | Slug, title, summary, description, price (INR), duration, status, teacher FK |
| `Module` | Ordered sections within a course |
| `Lecture` | YouTube video ID, material URL, position within module |
| `LiveSession` | Zoom links, group or individual, scheduled/live/completed/cancelled |
| `Enrollment` | Student ↔ Course with progress percentage |
| `LectureProgress` | Per-user watch time & completion per lecture |
| `Quiz` / `Question` / `QuizAttempt` | MC, T/F, short/long answer quizzes with scoring |
| `Certificate` / `CertificateTemplate` | Issued certs with unique IDs, customizable template |
| `Payment` | Razorpay order/payment IDs, status, validation notes |
| `BlogPost` | Articles / Islamic Q&A content |

---

## Application Architecture

### Route Groups (App Router)

```
src/app/
├── (admin)/admin/        # Admin portal (protected: ADMIN, SUPER_ADMIN)
├── (auth)/               # Login, register, forgot-password pages
├── (public)/             # Courses, blog, donate, verify
├── (student)/            # Dashboard, profile, my-courses, learn, grades, certs
├── (teacher)/teacher/    # Teacher dashboard
├── api/                  # REST API routes
├── checkout/             # Payment checkout
├── post-login/           # Role-based redirect after auth
└── unauthorized/         # Permission error
```

### Admin Portal (`/admin/*`) — The Most Feature-Rich Area

| Route | Feature |
|---|---|
| `/admin` | Dashboard with 8 stat cards + navigation links |
| `/admin/courses` | List all courses, create/edit/manage materials |
| `/admin/courses/new` | Create course (title, slug, summary, price, teacher, status) |
| `/admin/courses/[id]/edit` | Edit course details |
| `/admin/courses/[id]/materials` | Manage modules, lectures, YouTube refs, material URLs |
| `/admin/articles` | CRUD blog posts with publish/unpublish |
| `/admin/teachers` | Create, list, update, reset password, assign courses |
| `/admin/students` | Create, list, update, reset password, manage enrollments |
| `/admin/live-classes` | Group & individual Zoom live sessions management |
| `/admin/payments` | List payments, validate status, add notes |
| `/admin/certificates/template` | Customize certificate background, text, colors |
| `/admin/lectures` | Lecture management |
| `/admin/quizzes` | Quiz management |

### Student Portal (`/dashboard`, `/my-courses`, `/learn`, etc.)

- Database-backed dashboard with enrolled courses, progress, upcoming classes
- Profile page, grades page, certificates page
- Lecture player placeholder at `/learn/[courseId]/[lectureId]`
- Certificate view with download capability

### Teacher Portal (`/teacher`)

- Shows assigned courses with enrollment counts
- Upcoming live sessions (group + individual)
- Summary stats (courses, students, lectures, upcoming classes)

---

## Authentication & Authorization

### Auth Flow
```
Register → /api/auth/register → bcrypt hash → store as STUDENT → auto-login
Login → NextAuth credentials → bcrypt compare → JWT session → /post-login → role redirect
```

### Middleware Protection ([middleware.ts](file:///Users/zaheerkhan/Shared/P-p/route-to-janna/middleware.ts))
- `/admin/*` → requires `ADMIN` or `SUPER_ADMIN`
- `/teacher/*` → requires `TEACHER`
- Student routes (`/dashboard`, `/profile`, `/my-courses`, `/learn`, `/grades`, `/certificates`) → requires `STUDENT`
- Wrong-role users are redirected to their correct home dashboard
- `/admin/login` and `/teacher/login` are exempted (public)

### Role Home Routes ([roles.ts](file:///Users/zaheerkhan/Shared/P-p/route-to-janna/src/lib/roles.ts))
- STUDENT → `/dashboard`
- TEACHER → `/teacher`
- ADMIN / SUPER_ADMIN → `/admin`

---

## API Routes

| Endpoint | Method | Purpose |
|---|---|---|
| `/api/auth/[...nextauth]` | * | NextAuth handler |
| `/api/auth/register` | POST | Student registration |
| `/api/admin/users` | POST | Admin creates teachers/students |
| `/api/payments/razorpay/order` | POST | Create Razorpay payment order |
| `/api/payments/razorpay/webhook` | POST | Razorpay event webhook |
| `/api/certificates/verify/[id]` | GET | Public certificate verification |

---

## Component Architecture

### UI Components (`src/components/ui/`)
- `button.tsx` — CVA-based button with variants
- `card.tsx` — Card, CardHeader, CardTitle, CardContent
- `input.tsx` / `textarea.tsx` — Form inputs
- `submit-button.tsx` — Loading-aware submit
- `field-error.tsx` — Inline validation errors
- `dynamic-island-alert.tsx` — Apple-style floating alerts

### Layout Components (`src/components/layout/`)
- `site-header.tsx` — Navigation header
- `site-footer.tsx` — Footer
- `auth-shell.tsx` — Auth page wrapper
- `simple-page.tsx` — Generic page layout

### Admin Forms (`src/components/admin/`)
7 specialized forms: course, materials, articles, live classes, users, payments, certificate template

### Auth Components (`src/components/auth/`)
Login form, register form, forgot password, auth navigation

### Providers (`src/components/providers/`)
- `ThemeProvider` — Dark/light mode with system preference
- `AuthProvider` — NextAuth session provider
- `ApiLoadingProvider` — Global API loading state

---

## Design System

### Theme ([globals.css](file:///Users/zaheerkhan/Shared/P-p/route-to-janna/src/app/globals.css))

The app uses a sophisticated **warm green + gold** color palette with full dark mode:

| Token | Light | Dark |
|---|---|---|
| `--primary` | `#11624f` (deep teal) | `#5dd0ae` (bright teal) |
| `--accent` | `#c88a2d` (warm gold) | `#e2ad55` (light gold) |
| `--background` | `#f7f3eb` (warm cream) | `#081411` (deep dark) |
| `--foreground` | `#10201c` | `#f6f1e8` |
| `--card` | `#fffdfa` | `#10201c` |

- **Font**: Poppins (400, 500, 600, 700)
- **Animations**: Dynamic Island alerts (Apple-inspired spring animation)
- **Background**: Radial gradient overlays for depth
- **Print styles**: Header/footer hidden, white background

---

## Deployment

### Docker ([Dockerfile](file:///Users/zaheerkhan/Shared/P-p/route-to-janna/Dockerfile))
Multi-stage build: `node:22-alpine` → deps → build (with Prisma generate) → production runner with standalone output.

### Docker Compose ([docker-compose.yml](file:///Users/zaheerkhan/Shared/P-p/route-to-janna/docker-compose.yml))
- PostgreSQL 18 Alpine + persistent volume
- Web container with `prisma db push` on start
- Health checks on postgres

---

## Project Status

### ✅ Implemented
- Full admin CRUD for courses, modules, lectures, live sessions, articles, teachers, students
- Student dashboard, profile, grades, certificates (DB-backed)
- Teacher dashboard with course/student/upcoming class views
- Payment flow (Razorpay order + webhook)
- Certificate template customization
- Role-based auth with middleware protection
- Dark/light theme with system preference
- Docker deployment configuration

### 🚧 Planned / In-Progress (per [FEATURES.md](file:///Users/zaheerkhan/Shared/P-p/route-to-janna/docs/FEATURES.md))
- YouTube video embed + progress tracking
- Quiz unlock after lecture completion
- Quiz attempts and scoring
- Certificate PDF generation with QR codes
- Enroll student after successful payment
- Student communication for teachers
- Filtering/search for large lists
- Donation records

### 📁 Empty Scaffolded Directories
The `src/features/` and `src/server/services/` directories are created but empty — likely reserved for future domain-driven organization.

---

## Git History

| Commit | Description |
|---|---|
| `3bc3d71` | Initial commit from Create Next App |
| `8ca9026` | Full-stack platform with auth, admin dashboard, deployment configs |
| `2a05299` | Comprehensive admin dashboard for courses, live classes, articles (HEAD) |

---

## Key Files Quick Reference

| Purpose | File |
|---|---|
| Root layout | [layout.tsx](file:///Users/zaheerkhan/Shared/P-p/route-to-janna/src/app/layout.tsx) |
| Homepage | [page.tsx](file:///Users/zaheerkhan/Shared/P-p/route-to-janna/src/app/page.tsx) |
| Auth config | [auth.ts](file:///Users/zaheerkhan/Shared/P-p/route-to-janna/src/lib/auth.ts) |
| DB client | [db.ts](file:///Users/zaheerkhan/Shared/P-p/route-to-janna/src/lib/db.ts) |
| Middleware | [middleware.ts](file:///Users/zaheerkhan/Shared/P-p/route-to-janna/middleware.ts) |
| Prisma schema | [schema.prisma](file:///Users/zaheerkhan/Shared/P-p/route-to-janna/prisma/schema.prisma) |
| Global styles | [globals.css](file:///Users/zaheerkhan/Shared/P-p/route-to-janna/src/app/globals.css) |
| Site config | [site.ts](file:///Users/zaheerkhan/Shared/P-p/route-to-janna/src/config/site.ts) |
| Course actions | [actions.ts](file:///Users/zaheerkhan/Shared/P-p/route-to-janna/src/app/(admin)/admin/courses/actions.ts) |
| User actions | [actions.ts](file:///Users/zaheerkhan/Shared/P-p/route-to-janna/src/app/(admin)/admin/users/actions.ts) |
