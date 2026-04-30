# Auth And Credentials

## Auth Provider

The project uses Auth.js / NextAuth with a credentials provider.

Main files:

- `src/lib/auth.ts`
- `src/app/api/auth/[...nextauth]/route.ts`
- `src/components/providers/auth-provider.tsx`
- `middleware.ts`

## User Registration

Student registration goes through:

```txt
POST /api/auth/register
```

The API:

- validates name, email, password, confirm password
- lowercases email
- checks duplicate email
- hashes password with bcrypt
- stores user with `role = STUDENT`

Passwords must never be sent in the URL. All auth forms use `method="post"` and
client-side submit handlers.

## Login

Login uses:

```txt
signIn("credentials")
```

The credentials provider:

- finds user by email
- checks `passwordHash`
- compares password with bcrypt
- creates a JWT session
- stores role in session token

After login, users are sent to:

```txt
/post-login
```

That route redirects by role:

```txt
SUPER_ADMIN -> /admin
ADMIN -> /admin
TEACHER -> /teacher
STUDENT -> /dashboard
```

If a logged-in user opens `/login`, `/register`, `/admin/login`, or
`/teacher/login`, the page redirects them to their role home instead of showing
the auth form again.

## Logout

Header logout uses:

```txt
signOut({ callbackUrl: "/login" })
```

The navbar shows the logged-in user's name/email and links it to the correct
role dashboard.

## Roles

Current roles in Prisma:

- `SUPER_ADMIN`
- `ADMIN`
- `TEACHER`
- `STUDENT`

Route protection:

- Admin routes require `ADMIN` or `SUPER_ADMIN`.
- Teacher routes require `TEACHER`.
- Student routes require `STUDENT`.
- Wrong-role access redirects to the correct role home.

## Admin-Created Accounts

Admins create teachers and students through:

```txt
POST /api/admin/users
```

Only `ADMIN` and `SUPER_ADMIN` sessions can call this endpoint.

## Environment Variables

Required local and production variables:

```txt
DATABASE_URL
NEXTAUTH_SECRET
NEXTAUTH_URL
NEXT_PUBLIC_APP_URL
RAZORPAY_KEY_ID
RAZORPAY_KEY_SECRET
RAZORPAY_WEBHOOK_SECRET
```

Example file:

```txt
.env.example
```

Never commit `.env`.

## First Admin Account

Because public registration only creates students, the first admin must be
created manually by one of these methods:

- database seed script
- direct database insert
- temporary setup route removed after use

Current seed command:

```bash
npm run db:seed
```

Local seed users:

```txt
superadmin@routetojanna.test / ChangeMe@123456 / SUPER_ADMIN
admin@routetojanna.test / ChangeMe@123456 / ADMIN
teacher@routetojanna.test / ChangeMe@123456 / TEACHER
student@routetojanna.test / ChangeMe@123456 / STUDENT
```

Use these only for development. Change all passwords before production.
