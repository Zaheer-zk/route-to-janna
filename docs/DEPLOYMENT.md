# Deployment

## Local Development

```bash
npm install
npm run db:generate
npx prisma db push
npm run dev
```

Local app:

```txt
http://localhost:3000
```

## Docker Development

```bash
npm run docker:dev
```

Docker development runs the app and PostgreSQL together. The app uses:

```txt
postgresql://postgres:zxcvbnmn@postgres:5432/route_to_janna?schema=public
```

From the host machine, the Docker database is exposed at:

```txt
localhost:5433
```

## Environment

Create `.env` from `.env.example` and fill:

```txt
DATABASE_URL
NEXTAUTH_SECRET
NEXTAUTH_URL
NEXT_PUBLIC_APP_URL
RAZORPAY_KEY_ID
RAZORPAY_KEY_SECRET
RAZORPAY_WEBHOOK_SECRET
```

Generate a strong Auth.js secret:

```bash
openssl rand -base64 32
```

## Ubuntu Production

Recommended:

```txt
Ubuntu 24.04 LTS
Node.js LTS
PostgreSQL
Nginx
PM2 or Docker
Cloudflare
```

Production build:

```bash
npm ci
npm run db:generate
npm run db:deploy
npm run build
npm run start
```

Production-style Docker run:

```bash
npm run docker:up
```

## Nginx

Nginx should proxy HTTPS traffic to:

```txt
127.0.0.1:3000
```

## Cloudflare

Use Cloudflare for:

- DNS
- HTTPS
- basic firewall rules
- DDoS protection
- caching static assets

## Production Checklist

- Correct `DATABASE_URL`.
- Strong `NEXTAUTH_SECRET`.
- HTTPS enabled.
- Razorpay webhook configured.
- Database backup enabled.
- First admin seeded.
- Admin routes tested.
- Registration tested.
- Login/logout tested.
