Notes Backend

Express + TypeScript + Prisma backend for multi-tenant notes app.

Run locally:

1. Install dependencies: npm install
2. Set DATABASE_URL in .env
3. npx prisma generate
4. npx prisma migrate dev --name init
5. npm run seed
6. npm run dev

Health: GET /health

Seed accounts: admin@acme.test / password, user@acme.test / password, admin@globex.test / password, user@globex.test / password
