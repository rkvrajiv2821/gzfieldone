# Production Deployment Commands

Step-by-step commands to deploy the Perfect CRM on a production server.

---

## First-Time Setup (New Server)

Run these commands in order after pulling the code for the first time.

```bash
# 1. Install dependencies
npm install

# 2. Generate Prisma client
npx prisma generate

# 3. Apply database migrations
#    - If DB is fresh (no tables): runs all migrations
#    - If DB already has tables: baseline first (see Baseline section below)
npx prisma migrate deploy

# 4. (Optional) Seed initial data — confirm seed.ts content before running on prod
npm run db:seed

# 5. Build the Next.js application
npm run build

# 6. Start the app with PM2
npm run prod
```

---

## Routine Deployment (Existing Server — Code Update)

Run these after pulling latest changes with `git pull`.

```bash
# 1. Install any new dependencies
npm install

# 2. Regenerate Prisma client (if schema changed)
npx prisma generate

# 3. Apply any new migrations
npx prisma migrate deploy

# 4. Rebuild the app
npm run build

# 5. Restart PM2
pm2 restart marketing-crm
```

---

## Baseline (One-Time — If DB Already Has Tables but No Migration History)

Only needed when setting up Prisma migrations on an existing database.

```bash
# 1. Create migrations folder and generate baseline SQL
mkdir -p prisma/migrations/0_init
npx prisma migrate diff \
  --from-empty \
  --to-schema prisma/schema.prisma \
  --script > prisma/migrations/0_init/migration.sql

# 2. Mark baseline as already applied (does NOT re-run SQL on existing tables)
npx prisma migrate resolve --applied 0_init

# 3. Verify
npx prisma migrate deploy
```

---

## Useful PM2 Commands

```bash
pm2 list                        # Show running apps
pm2 logs marketing-crm          # View logs
pm2 restart marketing-crm       # Restart app
pm2 stop marketing-crm          # Stop app
pm2 delete marketing-crm        # Remove from PM2
```

---

## Check Migration Status

```bash
npx prisma migrate status
```

---

> **Note:** Never use `prisma db push` or `prisma migrate dev` on production.
> Always use `prisma migrate deploy` for production databases.
