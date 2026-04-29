# Ubuntu Deployment

Recommended production server:

```txt
Ubuntu 24.04 LTS
Node.js LTS
PostgreSQL
Nginx
Cloudflare
PM2 or Docker
```

Basic deployment flow:

```bash
npm install
npm run db:generate
npm run db:deploy
npm run build
npm run start
```

Environment variables:

```txt
DATABASE_URL
NEXTAUTH_SECRET
NEXTAUTH_URL
NEXT_PUBLIC_APP_URL
RAZORPAY_KEY_ID
RAZORPAY_KEY_SECRET
RAZORPAY_WEBHOOK_SECRET
```

Nginx should reverse proxy the public domain to the Next.js process, usually
running on `127.0.0.1:3000`.

Production checklist:

- Use HTTPS through Cloudflare and/or Certbot.
- Keep `.env` outside git.
- Run database migrations before starting a new release.
- Enable daily PostgreSQL backups.
- Configure Razorpay webhooks with signature verification.
- Use strong admin passwords and add 2FA before launch.
- Restrict admin routes by role before real student data is added.
