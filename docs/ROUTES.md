# Routes

## Public Routes

| Route | Purpose |
| --- | --- |
| `/` | Home page |
| `/courses` | Course listing |
| `/courses/[slug]` | Public course details |
| `/blog` | Articles and Q&A |
| `/donate` | Donations, not zakat |
| `/verify/[certificateId]` | Public certificate verification |
| `/checkout` | Payment checkout placeholder |
| `/unauthorized` | Permission error page |

## Auth Routes

| Route | Purpose |
| --- | --- |
| `/login` | Student/general login |
| `/register` | Student registration |
| `/forgot-password` | Password reset placeholder |
| `/admin/login` | Admin login |
| `/teacher/login` | Teacher login |

## Student Routes

Protected by middleware.

| Route | Purpose |
| --- | --- |
| `/dashboard` | Student dashboard |
| `/my-courses` | Enrolled courses |
| `/learn/[courseId]/[lectureId]` | Lecture player |
| `/grades` | Student grades |
| `/certificates` | Student certificates |

## Teacher Routes

Protected by middleware.

| Route | Purpose |
| --- | --- |
| `/teacher` | Teacher dashboard |

## Admin Routes

Protected by middleware.

| Route | Purpose |
| --- | --- |
| `/admin` | Admin dashboard |
| `/admin/courses` | Manage courses |
| `/admin/courses/new` | Create course |
| `/admin/lectures` | Manage lectures |
| `/admin/quizzes` | Manage quizzes |
| `/admin/students` | Manage students |
| `/admin/students/new` | Create student |
| `/admin/teachers` | Manage teachers |
| `/admin/teachers/new` | Create teacher |
| `/admin/payments` | Manage payments |

## API Routes

| Route | Purpose |
| --- | --- |
| `/api/auth/[...nextauth]` | Auth.js API |
| `/api/auth/register` | Create student account |
| `/api/admin/users` | Admin creates teachers/students |
| `/api/payments/razorpay/order` | Create Razorpay order |
| `/api/payments/razorpay/webhook` | Receive Razorpay events |
| `/api/certificates/verify/[certificateId]` | Verify certificate |

## Route Protection

Defined in `middleware.ts`.

- `/admin/:path*` requires `ADMIN` or `SUPER_ADMIN`.
- `/teacher/:path*` requires `TEACHER`.
- Student LMS routes require any logged-in session.
- `/admin/login` and `/teacher/login` stay public.
