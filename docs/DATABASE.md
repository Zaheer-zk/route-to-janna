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
npx prisma db push
```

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

`Certificate`:

- `certificateId`
- `studentName`
- `courseName`
- `issuedAt`
- `status`
- `pdfUrl`

## Storage Rules

- Store passwords only as bcrypt hashes.
- Store Razorpay IDs, not card details.
- Store certificate IDs as unique values.
- Do not expose private student data on public certificate verification.

## Current Database Status

The schema validates with Prisma. Database sync requires a working
`DATABASE_URL` in `.env`.
