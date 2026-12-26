# MentorLagbe

MentorLagbe is a smart tuition and mentorship platform. Tutors post tuition batches, students find and apply to them, and admins moderate everything. It has three roles (student, tutor, admin), JWT-protected APIs, image upload and one-time Stripe Pro plans.

**Live site:** https://YOUR-CLIENT.vercel.app
**Server repository:** https://github.com/Raiyan-Jisan/mentorlagbe-server
**Client repository:** https://github.com/Raiyan-Jisan/mentorlagbe-client

## Test accounts

| Role | Email | Password |
|---|---|---|
| Admin | YOUR-ADMIN-EMAIL | YOUR-ADMIN-PASSWORD |
| Tutor | YOUR-TUTOR-EMAIL | YOUR-TUTOR-PASSWORD |
| Student | YOUR-STUDENT-EMAIL | YOUR-STUDENT-PASSWORD |

Stripe test card: `4242 4242 4242 4242`, any future expiry date, any CVC.

## Key features

- Email and password sign up with a role (student or tutor) and Google sign in. Admin accounts cannot be created through sign up.
- Public browse page with server-side search, filters (subject, class level, mode), price sorting and pagination.
- Tutors post, edit, delete and close tuitions. Free tutors can post 2 tuitions, Pro tutors unlimited.
- Admins approve or reject tuitions. Only approved and active tuitions are public.
- Students apply once per tuition, track the status and cancel pending applications. Tutors accept or reject applicants (Pro students get a Priority badge).
- Role-based dashboards with a collapsible sidebar. Opening another role's dashboard redirects you to your own.
- Admin dashboard with live statistics, user role management and read-only transactions.
- ImgBB image upload for tuition banners and profile photos.
- Stripe Checkout one-time Pro plans (Tutor $15, Student $10), verified on the server.
- Dark and light theme, loading skeletons, custom 404 and error pages, fully responsive.

## Challenges

1. **Server-side search and filter:** `GET /api/tuitions?search=&subject=&classLevel=&mode=&sort=fee_asc|fee_desc|newest&page=&limit=`. The Express route builds a MongoDB query (regex on title and subject, exact filters) and uses `.sort()`, `.skip()` and `.limit()`.
2. **JWT and role middleware:** the client gets a JWT from Better Auth (`authClient.token()`) and sends `Authorization: Bearer <token>`. Express `verifyToken` verifies the signature with `jose` against the Better Auth JWKS endpoint (issuer, audience and algorithm are enforced), loads the user from MongoDB, and then `verifyStudent`, `verifyTutor` or `verifyAdmin` checks the role stored in the database. Invalid or expired tokens return 401, wrong roles return 403.
3. **ImgBB upload:** the browser sends the file to `POST /api/uploads/image` (multipart). Express checks the MIME type, the real file signature and the 5 MB limit, uploads it to ImgBB with the key kept on the server, and returns the image URL.

Optional features: dark/light theme toggle, server-side pagination, seeded demo data.

## Tech stack and npm packages

Next.js (App Router), React, Tailwind CSS, daisyUI, better-auth, @better-auth/mongo-adapter, mongodb, react-hot-toast, react-icons.

## Run locally

1. `npm install`
2. Copy `.env.example` to `.env.local` and fill in the values
3. `npm run dev` (the server repository must also be running)

## Environment variables

`BETTER_AUTH_URL`, `BETTER_AUTH_SECRET`, `MONGODB_URI`, `MONGODB_DATABASE`, `NEXT_PUBLIC_SERVER_URL`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`