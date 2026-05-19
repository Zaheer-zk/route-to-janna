# Routes

## Public Routes

| Route | Purpose |
| --- | --- |
| `/` | Home page |
| `/courses` | Course listing |
| `/courses/[slug]` | Public course details |
| `/about` | Institute and founder introduction |
| `/teachers` | Institute teachers and qualifications |
| `/blog` | Articles and Q&A |
| `/blog/[slug]` | Public article detail |
| `/donate` | Donations, not zakat |
| `/verify/[certificateId]` | Public certificate verification |
| `/checkout` | Payment checkout placeholder |
| `/unauthorized` | Permission error page |
| `/post-login` | Role-based redirect after successful login |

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
| `/profile` | Student profile and enrolled course list |
| `/my-courses` | Enrolled courses |
| `/live-classes` | Student upcoming live classes and gated Zoom join links |
| `/learn/[courseId]/[lectureId]` | Lecture player |
| `/grades` | Student grades |
| `/certificates` | Student certificates |
| `/certificates/[certificateId]` | Student certificate view/download |

## Teacher Routes

Protected by middleware.

| Route | Purpose |
| --- | --- |
| `/teacher` | Teacher dashboard |
| `/teacher/live-classes` | Teacher upcoming group and individual live sessions |

## Admin Routes

Protected by middleware.

| Route | Purpose |
| --- | --- |
| `/admin` | Admin dashboard |
| `/admin/courses` | Manage courses |
| `/admin/courses/new` | Create course |
| `/admin/courses/[courseId]/edit` | Update course details |
| `/admin/courses/[courseId]/materials` | Add modules, materials, links, and YouTube videos |
| `/admin/live-classes` | Manage Zoom live classes |
| `/admin/live-classes/new` | Create course group or individual student live class |
| `/admin/live-classes/[liveClassId]/edit` | Edit live class schedule, link, type, student, course, and status |
| `/admin/articles` | Manage articles and Q&A |
| `/admin/articles/new` | Create article |
| `/admin/articles/[articleId]/edit` | Edit article |
| `/admin/lectures` | Manage lectures |
| `/admin/quizzes` | Manage quizzes |
| `/admin/students` | Manage students |
| `/admin/students/new` | Create student |
| `/admin/students/[studentId]` | Update student, reset password, and manage enrollments |
| `/admin/teachers` | Manage teachers |
| `/admin/teachers/new` | Create teacher |
| `/admin/teachers/[teacherId]` | Update teacher, reset password, and assign courses |
| `/admin/payments` | List, validate, and audit payments |
| `/admin/certificates/template` | Manage certificate template image and text sections |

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
- Student LMS routes require `STUDENT`.
- Wrong-role users are redirected to their correct dashboard.
- `/admin/login` and `/teacher/login` stay public.
