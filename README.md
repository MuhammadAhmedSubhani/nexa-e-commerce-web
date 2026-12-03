# Nexa Commerce

A professional e-commerce starter built with **Next.js App Router, TypeScript, Prisma ORM 7 and SQLite**. It includes a customer storefront, product search and categories, persistent cart, customer accounts, order placement, stock checks and a protected product admin area.

> This repository is a local-development starter. It uses SQLite and cash-on-delivery demo checkout so the full flow can be tested without payment credentials. Before production, switch to a managed database, configure a real payment provider, add transactional email, and complete the deployment/security checklist below.

## Live Preview

[View the Nexa Commerce preview](https://nexes1.netlify.app/)

## 1. Requirements

- Node.js **22.12+** (Node 22 LTS recommended)
- npm 10+
- VS Code or another editor

## 2. Install and run

```bash
# 1) Open this folder in your terminal
npm install

# 2) Create your local environment file
# Windows PowerShell:
Copy-Item .env.example .env
# macOS/Linux:
# cp .env.example .env

# 3) Generate Prisma Client, create the SQLite database and seed demo data
npm run db:setup

# 4) Start Next.js
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

`npm install` also runs `prisma generate` through the `postinstall` script. To inspect the local database visually, run `npm run db:studio`.

If you change the Prisma schema, run `npm run db:generate` and `npm run db:push` again. Prisma ORM 7 reads the connection URL from `prisma.config.ts`; the generated client is written to `src/generated/prisma/`.

## 3. Demo accounts

| Role | Email | Password |
| --- | --- | --- |
| Admin | `admin@nexa.store` | `Admin123!` |
| Customer | `customer@nexa.store` | `Customer123!` |

These credentials are for local development only. Change them before exposing the app to any network. The seed script resets the demo account password to the values above whenever it runs.

## 4. Main features

### Storefront
- Responsive landing page and product cards
- Shop page with keyword search and category filtering
- Product detail pages
- Add-to-cart, quantity updates, stock limits and cart persistence in local storage
- Shipping fee calculation and free-shipping threshold

### Customer account and orders
- Registration and login with bcrypt password hashing
- Signed, HTTP-only session cookie
- Protected account/order pages
- Server-side order pricing (the browser never decides product prices)
- Stock validation and stock decrement in a database transaction
- Cash-on-delivery demo checkout and order confirmation

### Admin
- Role-protected admin dashboard
- Product create, update and delete
- Product inventory and active status management
- Order list, fulfilment status updates and safe cancellation (restocks inventory for processing/packed orders)

### Engineering
- Feature-oriented source structure
- TypeScript strict mode
- Zod request validation
- Prisma ORM 7 data layer, SQLite driver adapter and schema
- Unit tests for core cart, currency and slug utilities
- ESLint and TypeScript scripts

## 5. Project structure

```text
nexa-e-commerce-web/
├── prisma/
│   ├── schema.prisma           # Relational data model
│   └── seed.ts                 # Demo users and catalog
├── prisma.config.ts            # Prisma 7 CLI/database configuration
├── public/                     # Static assets
├── docs/
│   ├── PROJECT_CHECKLIST.md    # Implementation progress
│   └── TEST_REPORT.md          # Verification report
├── src/
│   ├── app/
│   │   ├── (store)/            # Public storefront routes
│   │   ├── (auth)/              # Login and registration routes
│   │   ├── (admin)/             # Protected admin routes
│   │   └── api/                 # Route handlers / backend endpoints
│   ├── components/
│   │   ├── layout/              # Header, footer and shell components
│   │   ├── providers/           # Cart state provider
│   │   ├── store/               # Product, cart and checkout UI
│   │   └── admin/               # Admin management UI
│   ├── data/                    # Demo catalog fallback data
│   ├── features/
│   │   ├── auth/                # Session and authentication logic
│   │   ├── orders/              # Order rules and queries
│   │   └── products/            # Product queries and mutations
│   ├── lib/                     # Shared infrastructure and utilities
│   └── types/                   # Shared TypeScript contracts
├── tests/                       # Unit tests
├── .env.example
├── .vscode/                    # Recommended editor extensions
├── eslint.config.mjs
├── next.config.ts
└── package.json
```

## 6. Test and quality commands

```bash
npm test                 # Core unit tests
npm run lint             # ESLint
npm run typecheck        # TypeScript validation
npm run build            # Production compilation
```

## 7. Production-readiness work still required

- [ ] Replace local SQLite with PostgreSQL (or another managed production database) and deploy migrations.
- [ ] Replace cash-on-delivery-only demo checkout with a payment provider (e.g. Stripe or a locally supported provider). Verify payment status only from signed server webhooks.
- [ ] Configure transactional email for order confirmations, password reset and shipping updates.
- [ ] Add rate limiting, bot protection and login/register abuse controls.
- [ ] Add CSRF/origin checks for state-changing endpoints and security headers.
- [ ] Add proper password-reset and email-verification flows.
- [ ] Add tax and shipping-zone calculation, plus refund and returns workflows.
- [ ] Add image upload/storage (object storage) instead of relying on remote demo images.
- [ ] Add audit logging for admin actions and more granular admin permissions.
- [ ] Add end-to-end tests, accessibility checks and performance monitoring.
- [ ] Replace demo credentials and rotate `AUTH_SECRET` before deployment.
- [ ] Review privacy policy, terms, cookie notice and applicable local consumer/tax requirements.

## 8. Important implementation notes

- The database is a local SQLite file accessed through Prisma ORM 7 and the better-sqlite3 driver adapter. This is excellent for learning and local development, but not a shared or horizontally scaled production database.
- The cart is stored in the browser. The server re-reads product prices and stock when an order is submitted; it does not trust browser-submitted prices.
- Payment is currently **cash on delivery**. An order being created does not mean an online payment was received.
- `AUTH_SECRET` must be a long, random secret in every deployed environment. Never commit `.env`.
- The product catalog has fallback demo data for the storefront if the local database has not been seeded. Authentication, orders and admin actions require the database.
