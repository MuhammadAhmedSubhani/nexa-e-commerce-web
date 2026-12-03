# Nexa Commerce — Project Checklist

**Legend:** `[x]` implemented in the source code · `[ ]` intentionally left for production configuration or not yet implemented.

## Project foundation
- [x] Next.js App Router project scaffold
- [x] TypeScript strict-mode configuration and `@/*` import alias
- [x] Feature-oriented folder and file organization
- [x] Environment variable example file
- [x] Shared layout, metadata, global styles and responsive breakpoints
- [x] ESLint, type-check, build, test and database scripts

## Storefront
- [x] Responsive home page and brand navigation
- [x] Category navigation
- [x] Product catalog and product cards
- [x] Keyword search and category filtering
- [x] Product detail pages
- [x] Product stock display and sale price display
- [x] Add-to-cart actions
- [x] Cart quantity controls and remove action
- [x] Cart persistence in browser local storage
- [x] Cart subtotal, delivery fee and free-delivery threshold
- [x] Empty-cart and no-results states

## Accounts and security foundation
- [x] Customer registration endpoint
- [x] Customer sign-in endpoint
- [x] Password hashing with bcrypt
- [x] Signed HTTP-only session cookie
- [x] Sign-out endpoint and client action
- [x] Protected account route
- [x] Admin role gate on admin pages and admin product/order APIs
- [ ] Email verification and password reset
- [ ] Rate limiting and bot protection
- [ ] Production CSRF/origin policy and security-header review

## Orders and checkout
- [x] Checkout form with contact and delivery details
- [x] Cash-on-delivery demo payment selection
- [x] Server-side request validation
- [x] Server-side product and price lookup (client prices are not trusted)
- [x] Server-side stock validation
- [x] Transactional stock decrement and order creation
- [x] Order item price/name snapshots
- [x] Order confirmation page and account order history
- [ ] Online card/wallet payment provider and verified webhook handling
- [ ] Transactional order email and shipping notifications
- [x] Cancellation of processing/packed orders with stock restoration
- [ ] Refunds and returns workflows
- [ ] Shipping zones and tax calculation

## Admin area
- [x] Protected admin dashboard
- [x] Catalog product listing
- [x] Create product
- [x] Update product
- [x] Delete product (soft-deactivate products referenced by orders)
- [x] Stock, category, pricing and active/featured fields
- [x] Admin order listing and status changes
- [x] Safe cancellation of processing/packed orders with inventory restoration
- [x] Enforced order fulfilment state transitions
- [ ] Customer management and admin audit log
- [ ] Image upload/storage integration

## Database and test coverage
- [x] Prisma ORM 7 relational schema for users, products, orders and order items
- [x] SQLite local-development database configuration using the Prisma 7 better-sqlite3 adapter
- [x] Demo seed script and demo admin/customer accounts
- [x] Unit tests for cart math, free shipping, empty cart, slug formatting, quantity limits, currency formatting and order status transitions
- [ ] PostgreSQL production database and migrations
- [ ] Integration tests against a real test database
- [ ] Browser end-to-end tests
- [ ] Accessibility and performance audits

## Final verification performed in this workspace
- [x] Reviewed the generated file/folder structure
- [x] Corrected the free-shipping threshold to match the displayed Rs. 10,000 policy
- [x] Corrected admin catalog loading so inactive products remain visible to admins
- [x] Added TypeScript support for explicit `.ts` imports used by Node's built-in test runner
- [x] Removed the auth form's client-side search-parameter dependency and made post-login redirect targets server-provided and local-path-only
- [x] Forced catalog pages to request fresh product data instead of relying on build-time snapshots
- [x] Added a production guard that refuses to start session signing without a 32-character `AUTH_SECRET`
- [x] Upgraded Prisma to supported v7 with the ESM client generator, config file and SQLite driver adapter
- [x] Node built-in test run — **7 passed, 0 failed**
- [x] TypeScript syntax parse — **53 files passed**
- [x] Local import resolution check — **168 imports passed; generated Prisma client is produced during install**
- [x] JSON configuration parse — **passed**
- [ ] `npm install` — blocked here because the npm registry DNS lookup failed (`EAI_AGAIN`)
- [ ] `npm test` — wrapper uses `tsx`; the underlying seven tests passed with Node 22 built-in TypeScript stripping, but `tsx` could not be installed in this workspace
- [ ] `npm run lint` — not run; dependencies unavailable
- [ ] `npm run typecheck` — attempted; blocked by missing Next.js/React/Prisma/type packages because dependency installation failed
- [ ] `npm run db:setup` — not run; Prisma packages unavailable
- [ ] `npm run build` — not run; Next.js packages unavailable

## Release gate

Do not treat this starter as production-ready until the unchecked production items are completed, the test suite and production build pass locally/CI, secrets are rotated, and deployment configuration has been reviewed.
