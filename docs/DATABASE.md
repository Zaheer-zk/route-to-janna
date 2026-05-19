# Database

## Database

The project uses PostgreSQL with Prisma.

Main files:

- `prisma/schema.prisma`
- `src/lib/db.ts`
- `.env`

## Prisma Commands

```bash
npm run db:generate
npm run db:migrate
npm run db:deploy
npm run db:studio
npm run db:seed
npm run db:seed:courses
npx prisma db push
```

`db:seed` seeds the default users and certificate template. `db:seed:courses`
seeds the institute courses (Surah Tafsir series, Aqeedah texts, and the
Personality Development Course). Both scripts are idempotent.

## Current Models

Core auth:

- `User`
- `Account`
- `Session`
- `VerificationToken`

LMS:

- `Course`
- `Module`
- `Lecture`
- `LiveSession`
- `Enrollment`
- `LectureProgress`
- `Quiz`
- `Question`
- `QuizAttempt`

Certificates:

- `Certificate`

Payments/content:

- `Payment`
- `BlogPost`

## Important Fields

`User`:

- `name`
- `email`
- `passwordHash`
- `role`

`Course`:

- `slug`
- `title`
- `summary`
- `description`
- `priceInr`
- `duration`
- `status`
- `teacherId`

`Module`:

- `courseId`
- `title`
- `position`

`Lecture`:

- `moduleId`
- `title`
- `description`
- `youtubeVideoId`
- `materialUrl`
- `position`

`LiveSession`:

- `courseId`
- `studentId`
- `title`
- `description`
- `zoomLink`
- `startsAt`
- `endsAt`
- `type`
- `status`

`Enrollment`:

- `userId`
- `courseId`
- `status`
- `progressPct`
- `completedAt`

Used to attach students to courses and show progress in student/admin views.

`Course.teacherId`:

- connects a course to a teacher user
- used by teacher management and course management

`Certificate`:

- `certificateId`
- `studentName`
- `courseName`
- `issuedAt`
- `status`
- `pdfUrl`

`Payment`:

- `userId`
- `courseId`
- `amountInr`
- `status`
- `razorpayOrderId`
- `razorpayPaymentId`
- `method`
- `purpose`
- `validationNotes`
- `verifiedAt`

`BlogPost`:

- `slug`
- `title`
- `excerpt`
- `content`
- `published`
- `publishedAt`

## User Management

Admins can:

- update teacher/student names and emails
- reset teacher/student passwords
- assign courses to teachers
- enroll students into courses

Password resets replace `User.passwordHash` with a new bcrypt hash.

## Storage Rules

- Store passwords only as bcrypt hashes.
- Store Razorpay IDs, not card details.
- Store payment validation notes, not sensitive card/bank details.
- Store Zoom links only inside protected admin/student/teacher views.
- Store certificate IDs as unique values.
- Do not expose private student data on public certificate verification.

## Current Database Status

The schema validates with Prisma. Database sync requires a working
`DATABASE_URL` in `.env`.
