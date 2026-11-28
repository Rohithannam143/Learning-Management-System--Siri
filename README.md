# EduSphere LMS

A role-based Learning Management System built with React, TypeScript, Node.js, Express, MongoDB and Firebase Authentication. A MySQL reference schema is also included for the database coursework/integration requirement.

## Roles and capabilities

- **Student:** account registration, verified email login, published course discovery, enrollment, lesson progress, assignments/submissions and completion certificates.
- **Instructor:** create and manage courses, add lessons, publish courses, view enrolled learners, create quizzes and assignments, and grade submissions.
- **Administrator:** platform overview, user/role/status management, course moderation and aggregate reports.

## Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, TypeScript, Vite, React Router |
| UI | Bootstrap 5, responsive glassmorphism CSS, Lucide |
| API | Node.js 20+, Express |
| Main database | MongoDB + Mongoose |
| Authentication | Firebase Authentication (email/password, verification, password reset) |
| API identity verification | Firebase Admin SDK |
| Authorization | MongoDB roles, server-side middleware |
| Relational reference | MySQL schema in `server/sql/schema.sql` |
| Validation/security | Zod, Helmet, CORS, rate limiting |
| Tests | Vitest, Testing Library, Node test runner |
| CI | GitHub Actions |

## Local setup

### Frontend

From the repository root:

```bash
cp .env.example .env
npm install
npm run dev
```

Set `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, and `VITE_FIREBASE_APP_ID` from your Firebase Web App configuration.

### API

In another terminal:

```bash
cd server
cp .env.example .env
npm install
npm run dev
```

Set `MONGODB_URI`, `JWT_SECRET` (at least 32 characters), `CLIENT_URL`, `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, and `FIREBASE_PRIVATE_KEY`. The Firebase Admin values come from a service account. Keep the private key and MongoDB URI secret; never commit them.

Enable **Email/Password** provider in Firebase Authentication and configure the authorized domains and email verification template in Firebase Console. Firebase sends verification and password-reset emails; no separate SMTP provider is required for these flows.

### Administrator account

Create the initial admin record with:

```bash
cd server
npm run seed:admin -- "Platform Admin" admin@example.com "Use-A-Long-Unique-Password"
```

Then create/sign in to the same email through Firebase and verify it. The first verified Firebase session links to the existing MongoDB admin record by email, preserving the admin role. Do not expose admin credentials.

## Deployment

- **Frontend:** GitHub Pages or another static host. Configure `VITE_API_URL` to the deployed API URL plus `/api`, and set all four `VITE_FIREBASE_*` values at build time.
- **Backend:** Render using `render.yaml`. Configure `MONGODB_URI`, `CLIENT_URL` (the exact deployed frontend origin), and the three Firebase Admin values in Render environment settings. Render generates `JWT_SECRET`.
- **Database:** Create a MongoDB Atlas database, create a least-privilege database user, allow the Render service network as required, and use the Atlas connection string as `MONGODB_URI`.
- Never put Firebase service-account private keys, database passwords, or JWT secrets in frontend variables or Git.

## Checks

```bash
npm install
npm run build
npm test
cd server && npm install && npm test
```

## API overview

- `POST /api/auth/firebase/session` exchanges a verified Firebase ID token for the MongoDB LMS user profile.
- `GET /api/auth/me`, `PATCH /api/auth/profile`
- `GET /api/courses`, `GET /api/courses/:id`, course create/update/publish/archive endpoints
- `POST /api/enrollments/:courseId`, `GET /api/enrollments/mine`, lesson completion endpoint
- `GET /api/instructor/courses`, `GET /api/instructor/students`
- `/api/assignments` for assignment creation, learner submission and instructor grading
- `/api/quizzes` for instructor authoring and student attempts
- `GET /api/certificates/mine` for completed-course certificate records
- `/api/admin` for platform overview, users, roles, moderation and reports
- `GET /api/health` for service health

Protected API endpoints require a Firebase ID token in `Authorization: Bearer <token>`. The server verifies tokens with Firebase Admin and then loads the user's role from MongoDB. Public sign-up always creates a student; instructor/admin roles must be assigned by an administrator.

## Remaining production work

The feature branch contains the core LMS workflows and deployment scaffolding, but production readiness still requires configured cloud credentials, a live MongoDB Atlas database, deployed API/frontend integration testing, dependency/security review, backups/monitoring, and browser/device QA. Payment processing, managed video/file storage and a fully downloadable server-generated certificate PDF are not included. Certificates currently use the browser print/save-to-PDF flow.
