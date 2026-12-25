# MentorLagbe Client — Project Context

This document describes **only what is actually implemented** as of Stage 1–2 (auth, DB lifecycle, base API, UI shell).

## Architecture Overview
- **Frontend & Auth (`client/`)**: Next.js 16.5.0 (App Router, JavaScript, Turbopack), React 19.3.1, Tailwind CSS v4, DaisyUI v5 (`mentorlagbe-light` / `mentorlagbe-dark`), `react-hot-toast`, `react-icons`.
- **Auth Engine**: Better Auth `1.7.29` with `@better-auth/mongo-adapter` and `jwt()` plugin lives exclusively in the Next.js app. The only Next.js API route is `src/app/api/auth/[...all]/route.js`.
- **Backend API (`server/`)**: Express 5.3.0 REST API with `jose` JWKS verification and MongoDB Node driver 7.9.1. Contains zero Better Auth code.

## Implemented Routes (`client/src/app/`)
- `/` — Foundation landing page (Stage 3 will add dynamic featured tuitions, pricing, how-it-works, subjects/stats).
- `/sign-up` — Email/password registration with explicit Student/Tutor role selection (no Admin option) + Google sign-in button.
- `/sign-in` — Email/password + Google sign-in with safe internal `callbackUrl` redirect.
- `/api/auth/[...all]` — Better Auth handler (`GET`, `POST`).
- `/dashboard` — Server-side role redirect to `/dashboard/${user.role}`.
- `/dashboard/student` — Student overview stub with live JWT verification card (`AuthVerifyCard`).
- `/dashboard/tutor` — Tutor overview stub with live JWT verification card.
- `/dashboard/admin` — Admin overview stub with live JWT verification card.
- `/dashboard/profile` — Profile view/edit form backed by `GET /api/users/me` and `PATCH /api/users/me`.
- `not-found.jsx`, `error.jsx`, `loading.jsx` — Custom 404, error boundary, and skeleton loader.

## Authentication Flow
1. User registers on `/sign-up` selecting `"student"` or `"tutor"` (or signs in with Google, which defaults to `"student"`).
2. `src/lib/auth.js` (`databaseHooks.user.create.before`):
   - Validates role is strictly `"student"` or `"tutor"`. Any other value (including `"admin"`) throws `APIError("BAD_REQUEST")`.
   - Unconditionally sets `plan: "free"` (and `plan` also has `input: false`).
   - Saves user to MongoDB collection `users`.
3. `src/proxy.js` protects `/dashboard/:path*` using `getSessionCookie(request)` from `better-auth/cookies` (zero database calls).
4. `src/app/dashboard/layout.jsx` calls `getServerUser()` (`src/lib/auth-server.js`), which verifies the session via Better Auth and reloads the authoritative user document (`role`, `plan`, etc.) from MongoDB `users`.
5. Role sub-layouts (`student/layout.jsx`, `tutor/layout.jsx`, `admin/layout.jsx`) redirect users whose DB role does not match back to `/dashboard/${user.role}`.
6. `Navbar.jsx` renders a skeleton while `authClient.useSession()` is pending to prevent auth UI flashes on reload.

## JWT & JWKS Verification
- **Client**: `src/lib/auth-client.js` configures `createAuthClient({ plugins: [jwtClient()] })`. `src/lib/api.js` calls `authClient.token()` and sends `Authorization: Bearer <token>` on authenticated Express requests.
- **Server (`server/src/middlewares/verifyToken.js`)**:
  - `createRemoteJWKSet(new URL(`${env.clientUrl}/api/auth/jwks`))` is created **once** at module scope.
  - `jwtVerify` explicitly verifies `issuer: env.jwtIssuer` (defaults to `CLIENT_URL` without trailing slash), `audience: env.jwtAudience`, and `algorithms: ["EdDSA"]`.
  - These defaults were verified against installed `better-auth@1.7.29` (`dist/plugins/jwt/sign.mjs` and `adapter.mjs`: default alg `EdDSA`, default `iss`/`aud` = `baseURL`, default `sub` = `session.user.id`, default expiration `15m`).
  - After signature verification, Express loads the user from MongoDB `users` by `payload.sub` and reads `role` and `plan` exclusively from the database.
  - **Note**: Live end-to-end inspection of a minted token against MongoDB Atlas is still pending because Atlas currently returns `bad auth : authentication failed (code 8000)` for the configured `MONGODB_URI`.

## MongoDB Lifecycle
- **Client (`src/lib/mongodb.js`)**:
  - Exactly one `MongoClient` cached on `globalThis._mentorLagbeMongoClient`.
  - Connection promise cached on `globalThis._mentorLagbeMongoPromise`; reset to `null` on initial connect failure only if it is still the active promise.
  - `getDbHandle()` shares that single client with Better Auth's adapter so `next build` does not trigger an eager DB handshake during static page collection.
  - `src/app/api/auth/[...all]/route.js` awaits `getDb()` on each auth request.
  - Zero `.close()` calls anywhere in `client/src`.
- **Server (`server/src/config/db.js`)**:
  - Exactly one `MongoClient` per process with cached `clientPromise` and reset-on-failure guard.
  - Connects lazily inside `verifyToken` (after JWT signature check) and inside route handlers so unauthenticated/invalid-JWT calls return `401` immediately.
  - `.close()` exists only in `closeDB()`, invoked on `SIGINT`/`SIGTERM` in `server/index.js`.

## Collections & Indexes
Indexes ensured by `server/src/config/db.js` on first DB connection:
- `users` — managed by Better Auth (`modelName: "users"`), profile updates via Express `PATCH /api/users/me`.
- `tuitions` — indexes `{ approvalStatus: 1, isActive: 1, createdAt: -1 }` and `{ tutorEmail: 1, createdAt: -1 }`. (Routes not yet implemented — Stage 3.)
- `applications` — unique `{ tuitionId: 1, studentEmail: 1 }`, plus `{ tutorEmail: 1, appliedAt: -1 }` and `{ studentEmail: 1, appliedAt: -1 }`. (Routes not yet implemented — Stage 4.)
- `payments` — unique `{ stripeSessionId: 1 }`. (Routes not yet implemented — Stage 7.)

## Currently Implemented Express API Endpoints
- `GET /` — Service status check (public).
- `GET /api/health` — Database ping health check (public).
- `GET /api/users/me` — Returns DB-verified user profile (`verifyToken`).
- `PATCH /api/users/me` — Updates `name`, `phone`, `bio`, `image` only (`verifyToken`). Disallows modifying `role`, `plan`, `email`, `_id`.
- `GET /api/auth/verify` — Verifies JWT + DB user (`verifyToken`).
- `GET /api/auth/verify-student` — Role middleware smoke route (`verifyToken`, `verifyStudent`).
- `GET /api/auth/verify-tutor` — Role middleware smoke route (`verifyToken`, `verifyTutor`).
- `GET /api/auth/verify-admin` — Role middleware smoke route (`verifyToken`, `verifyAdmin`).

## Deployment Notes
- `server/vercel.json` routes all requests to `index.js`, which exports `default app` and skips `app.listen()` when `VERCEL` is set or `NODE_ENV === "production"`.
- Server CORS strictly allows only `CLIENT_URL` (normalized without trailing slash) with `Authorization` and `Content-Type` headers.
- Do **not** commit `.env` or `.env.local`; both `.gitignore` files ignore `.env*` and keep `!.env.example`.
- On Windows, `next build` requires running outside sandboxed junction restrictions.
