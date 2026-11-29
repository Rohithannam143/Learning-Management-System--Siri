# EduSphere LMS

A role-based Online Learning Management System built to align with the SparkIIT Full-Stack Web Development assessment. The application uses React, Bootstrap, Node.js, Express, MongoDB and MySQL reference schema/query material, with JWT authentication and bcrypt password hashing.

## Assessment-aligned technology stack

| Assessment area | Implementation |
|---|---|
| Frontend | HTML5, CSS3, JavaScript/TypeScript, React 18 |
| Responsive UI | Bootstrap 5 and custom responsive CSS |
| React development | Reusable components, props, forms, React Router and API state |
| Frontend testing | Vitest and React Testing Library |
| Backend | Node.js and Express.js REST APIs |
| Main database | MongoDB with Mongoose |
| Relational database | MySQL schema, relationships, joins, aggregation and normalization reference |
| Authentication | JWT access tokens |
| Password security | bcryptjs password hashing |
| Authorization | Student, instructor and administrator roles with custom Express middleware |
| Validation/security | Zod, Helmet, CORS, rate limiting, Cloudflare Turnstile, email OTP and dotenv |
| Deployment | GitHub Pages frontend, Render API and MongoDB Atlas |

## Roles and capabilities

- **Student:** register/login with CAPTCHA and email OTP, discover published courses, enroll, complete lessons, track progress, take quizzes, submit assignments and view printable completion certificates.
- **Instructor:** create and manage courses, add lessons, publish courses, view enrolled learners, create quizzes and assignments, and grade submissions.
- **Administrator:** platform overview, user/role/status management, course moderation and aggregate reports.

## Local setup

### 1. Frontend

From the repository root:

```bash
cp .env.example .env
npm install
npm run dev
```

Set `VITE_API_URL` to your API URL plus `/api`, and set `VITE_TURNSTILE_SITE_KEY` to the Cloudflare Turnstile site key. The default API URL is `http://localhost:5000/api`.

### 2. Backend

In another terminal:

```bash
cd server
cp .env.example .env
npm install
npm run dev
```

Configure `MONGODB_URI`, `JWT_SECRET` (at least 32 characters), `CLIENT_URL`, `TURNSTILE_SECRET_KEY`, `RESEND_API_KEY` and `MAIL_FROM`. The email sender must be verified with Resend. Never commit real credentials.

### 3. Create the first administrator

```bash
cd server
npm run seed:admin -- "Platform Admin" admin@example.com "Use-A-Long-Unique-Password"
```

The seed command stores a bcrypt hash and assigns the administrator role. Keep the credentials private. Admin sign-in also requires working CAPTCHA and email OTP delivery.

## Authentication flow

- `POST /api/auth/register` validates CAPTCHA, hashes the password with bcrypt and sends a one-time email code. The student record is created only after `POST /api/auth/register/verify` accepts the code.
- `POST /api/auth/login` validates CAPTCHA and the bcrypt password hash, then sends an email OTP. A JWT is issued only after `POST /api/auth/login/verify` accepts the code.
- OTPs are stored as SHA-256 hashes, expire after 10 minutes, allow five verification attempts and have a 60-second resend cooldown.
- `POST /api/auth/register/resend` and `POST /api/auth/login/resend` resend a pending verification code subject to cooldown.
- `GET /api/auth/me`, `PATCH /api/auth/profile` and `PATCH /api/auth/password` manage the authenticated account.

## Deployment

- **Database:** Create a MongoDB Atlas cluster and least-privilege database user. Add the Atlas connection string as Render's `MONGODB_URI`.
- **Backend:** Deploy using `render.yaml`. Set `CLIENT_URL` to the exact frontend origin, plus `TURNSTILE_SECRET_KEY`, `RESEND_API_KEY` and a verified `MAIL_FROM`. Render generates a secure `JWT_SECRET`; retain it across deploys.
- **Frontend:** Deploy with GitHub Pages. Set GitHub repository Actions variables `VITE_API_URL` and `VITE_TURNSTILE_SITE_KEY`. The Turnstile widget's allowed hostnames must include the deployed GitHub Pages hostname.
- **Secrets:** Keep `MONGODB_URI`, `JWT_SECRET`, `TURNSTILE_SECRET_KEY` and `RESEND_API_KEY` in Render environment settings, never in frontend variables or Git.

## Checks

```bash
npm install
npm run build
npm test
cd server && npm install && npm test
```

GitHub Actions runs frontend build/tests and backend tests for feature-branch pushes and pull requests to main.

## API overview

- `/api/auth` — CAPTCHA-protected registration and login, email OTP verification/resend, profile and password settings.
- `GET /api/courses`, `GET /api/courses/:id`, course create/update/publish/archive and lesson authoring endpoints.
- `POST /api/enrollments/:courseId`, `GET /api/enrollments/mine`, lesson completion endpoint.
- `/api/instructor` for instructor course and student management.
- `/api/assignments` for assignment creation, learner submission and instructor grading.
- `/api/quizzes` for instructor authoring and student attempts.
- `GET /api/certificates/mine` for completed-course certificate records.
- `/api/admin` for platform overview, users, roles, moderation and aggregate reports.
- `GET /api/health` for service health.

Protected API endpoints require `Authorization: Bearer <JWT>`. The API verifies token signature, algorithm, issuer, audience and expiry, then loads the current user and role from MongoDB. Public registration always creates a student; instructor/admin roles must be assigned by an administrator.

## Current scope and production checklist

The feature branch contains the core LMS learning, authoring, assessment, administration and authentication workflows. MySQL is represented through schema/query reference material; live transactional application persistence is MongoDB. Certificates currently use the browser print/save-to-PDF flow. Payment processing, hosted media/file storage, a detailed learning calendar and help/support content are not included.

Before real-world use, configure Atlas and Render, deploy the frontend with the correct API and Turnstile settings, test email OTP delivery and all roles/CRUD workflows against the live database, review dependency audit findings, configure backups/monitoring and complete browser/device QA.
