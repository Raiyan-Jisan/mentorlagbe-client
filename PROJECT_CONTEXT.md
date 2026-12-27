# MentorLagbe Client — Project Context

This document describes **only what is actually implemented** through the final stage.

## Architecture Overview
- **Frontend & Auth (`client/`)**: Next.js 16.5.0 (App Router, JavaScript, Turbopack), React 19.3.1, Tailwind CSS v4, DaisyUI v5 (`mentorlagbe-light` / `mentorlagbe-dark`), `react-hot-toast`, `react-icons`.
- **Auth Engine**: Better Auth `1.7.29` with `@better-auth/mongo-adapter` and `jwt()` plugin lives exclusively in the Next.js app. The only Next.js API route is `src/app/api/auth/[...all]/route.js`.
- **Backend API (`server/`)**: Express 5.3.0 REST API with `jose` JWKS verification and MongoDB Node driver 7.9.1. Contains zero Better Auth code.

## Implemented Client Routes (`client/src/app/`)
- `/` — Full landing page: Hero with live search, 6 latest Featured Tuitions from MongoDB, Pricing section, How It Works (4 steps), live DB counters, clickable Top Subjects, and testimonials.
- `/tuitions` — Browse Tuitions with URL-synced server-side search (`title`/`subject`), filters (`subject`, `classLevel`, `mode`), fee sort, skeleton loading, and server-side pagination (`.skip()` / `.limit()`).
- `/tuitions/[id]` — Tuition Details page with tutor summary card, Verified Pro badge, and role-restricted `ApplyPanel` (submits to Stage 4 `POST /api/applications`; tutors/admins see disabled button + notice; guests prompted to sign in).
- `/pricing` — Free vs. one-time Stripe Pro plans comparison for Tutors (`$15`) and Students (`$10`) + FAQ.
- `/sign-up`, `/sign-in` — Auth pages with Student/Tutor role selector (no Admin option) and Google social sign-in.
- `/api/auth/[...all]` — Better Auth handler (`GET`, `POST`).
- `/dashboard`, `/dashboard/student`, `/dashboard/tutor`, `/dashboard/admin`, `/dashboard/profile` — Dashboard shell, role-guard layouts, JWT verification cards, and profile edit form (`GET`/`PATCH /api/users/me`).
- `not-found.jsx`, `error.jsx`, `loading.jsx` — Custom 404, error boundary, and skeleton loaders.

## Authentication Flow & Live-Verified JWT / JWKS
- **Signup Guard** (`src/lib/auth.js`): `databaseHooks.user.create.before` strictly allows only `"student"` or `"tutor"` (verified live: `"admin"` returns `400`), defaults Google sign-up to `"student"`, and unconditionally sets `plan: "free"` (`input: false`).
- **Live-inspected Better Auth JWT** (`better-auth@1.7.29`):
  - Protected header: `{ "alg": "EdDSA", "kid": "..." }`
  - Payload claims: `iat`, `name`, `email`, `emailVerified`, `createdAt`, `updatedAt`, `role`, `plan`, `phone`, `bio`, `id`, `sub`, `exp`, `iss`, `aud`
  - `iss` & `aud`: `http://localhost:3000` (from `BETTER_AUTH_URL`)
  - `sub`: string user `_id`; token lifetime: `900s` (15m)
  - `/api/auth/jwks`: serves 1 `EdDSA` public key
- **Express verification** (`server/src/middlewares/verifyToken.js`): `createRemoteJWKSet` created once at module scope; verifies `issuer`, `audience`, and `algorithms: ["EdDSA"]`; loads `role` and `plan` exclusively from MongoDB `users` (never trusting client/token claims).
- **Proxy** (`src/proxy.js`): uses `getSessionCookie` from `better-auth/cookies` (no DB calls) to protect `/dashboard/:path*`.

## MongoDB Lifecycle (Section 10)
- **Client** (`src/lib/mongodb.js`): single `MongoClient` cached on `globalThis._mentorLagbeMongoClient`; cached promise resets on initial failure only if active; `getDbHandle()` prevents eager connection during `next build`; zero `.close()` calls.
- **Server** (`server/src/config/db.js`): single `MongoClient` per process with cached `clientPromise` and reset-on-failure guard; Server API v1 `strict: true` (all aggregations use `$group`, never `distinct`); `.close()` exists only in `closeDB()` called on `SIGINT`/`SIGTERM`.

## Collections & Indexes
- `users` — managed by Better Auth (`modelName: "users"`), profile updates via `PATCH /api/users/me`.
- `tuitions` — indexes `{ approvalStatus: 1, isActive: 1, createdAt: -1 }` and `{ tutorEmail: 1, createdAt: -1 }`. Seeded with 12 approved Bangladesh tuitions via `server/seed.js`.
- `applications` — unique `{ tuitionId: 1, studentEmail: 1 }`, plus `{ tutorEmail: 1, appliedAt: -1 }` and `{ studentEmail: 1, appliedAt: -1 }`. (Routes coming in Stage 4; 3 sample docs seeded.)
- `payments` — unique `{ stripeSessionId: 1 }`. (Routes coming in Stage 7.)

## Implemented Express API Endpoints
- `GET /` — Service status (public).
- `GET /api/health` — DB ping check (public).
- `GET /api/stats` — Platform counters for Home page (public).
- `GET /api/users/me` — DB-verified user profile (`verifyToken`).
- `PATCH /api/users/me` — Updates `name`, `phone`, `bio`, `image` only (`verifyToken`).
- `GET /api/auth/verify`, `verify-student`, `verify-tutor`, `verify-admin` — Auth/role verification routes.
- `GET /api/tuitions` — Public search/filter/sort/paginate (`search`, `subject`, `classLevel`, `mode`, `sort`, `page`, `limit`).
- `GET /api/tuitions/filters` — Public distinct `subjects`, `classLevels`, `modes`.
- `GET /api/tuitions/mine` — Tutor's own tuitions + applicant counts + free post limit (`verifyToken`, `verifyTutor`).
- `GET /api/tuitions/:id` — Public approved & active tuition details + tutor summary (`400` invalid, `404` missing/pending).
- `POST /api/tuitions` — Create tuition with server-side 2-post limit for Free tutors (`verifyToken`, `verifyTutor`).
- `PATCH /api/tuitions/:id` — Update own tuition (`verifyToken`, `verifyTutor`, owner check).
- `DELETE /api/tuitions/:id` — Delete own tuition & linked applications (`verifyToken`, `verifyTutor`, owner check).

## Deployment Notes
- `server/vercel.json` routes all requests to `index.js`, exporting `default app`.
- Server CORS strictly allows only `CLIENT_URL` (no trailing slash) with `Authorization` and `Content-Type` headers.
- `.env` and `.env.local` are ignored by `.gitignore` while keeping `!.env.example`.
- On Windows sandbox, `next build` requires running outside sandboxed junction restrictions.

## Stage 4 update: applications and dashboards
- Applications live in the `applications` collection. The server enforces: only students apply, approved and active tuitions only, one application per student per tuition, students cancel only while pending, tutors only see and update applicants of their own tuitions, status changes only from pending.
- Role-based dashboard layout with sidebar; shared components `StatusBadge`, `ConfirmModal` and `DashboardSkeleton` live in `src/app/dashboard/components`.
- Free tutors can post at most 2 tuitions; the limit is enforced on the server and shown in the tutor dashboard.

## Features added after Stage 3
- Applications, student and tutor dashboards, admin dashboard (stats, users and role change, tuition approval, read-only transactions), all protected by JWT verification and the role stored in MongoDB.
- ImgBB upload through the protected Express endpoint `POST /api/uploads/image` (type, file signature and 5 MB checks; the key stays on the server).
- One-time Stripe Checkout for Pro Tutor ($15) and Pro Student ($10). The server creates the session, then verifies it with Stripe on `/payment/success` and activates the plan idempotently (unique index on `stripeSessionId`). No webhooks.