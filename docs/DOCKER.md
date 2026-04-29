# Docker

Docker is supported for both local development and production-style runs.

## Files

- `Dockerfile` - production image build.
- `docker-compose.yml` - production-style local stack.
- `docker-compose.dev.yml` - development stack with mounted source code.
- `.dockerignore` - keeps local/build-only files out of Docker images.

## Services

```txt
web       Next.js LMS application
postgres  PostgreSQL database
```

## Development

Run the development stack:

```bash
npm run docker:dev
```

Then open:

```txt
http://localhost:3000
```

The dev compose file:

- starts PostgreSQL on host port `5433`
- mounts the project into the container
- installs dependencies
- generates Prisma client
- pushes the Prisma schema
- starts `next dev`

## Production-Style Local Run

```bash
npm run docker:up
```

This builds the production image and runs:

```bash
npx prisma db push
node server.js
```

## Stop Containers

```bash
npm run docker:down
```

## Logs

```bash
npm run docker:logs
```

## Database URL

Inside Docker, use the service name `postgres`:

```txt
postgresql://postgres:zxcvbnmn@postgres:5432/route_to_janna?schema=public
```

From your host machine, use port `5433`:

```txt
postgresql://postgres:zxcvbnmn@localhost:5433/route_to_janna?schema=public
```

## Production Notes

Before real deployment:

- change `POSTGRES_PASSWORD`
- change `NEXTAUTH_SECRET`
- do not hardcode secrets in compose for production
- use Docker secrets or server environment variables
- run migrations with `npm run db:deploy`
- back up the PostgreSQL volume
