# EduSphere LMS

A role-based Learning Management System built with React, TypeScript, Node.js, Express and MongoDB. This repository also includes a MySQL relational schema for the database coursework/integration requirement.

## Roles and capabilities

- **Student:** account registration/login, published course discovery, enrollment, lesson progress, assignments/submissions and completion certificates.
- **Instructor:** create and manage courses, add lessons, publish courses, view enrolled learners, create assignments and grade submissions.
- **Administrator:** platform overview, user/role/status management, course moderation and aggregate reports.

## Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, TypeScript, Vite, React Router |
| UI | Bootstrap 5, custom responsive glassmorphism CSS, Lucide |
| API | Node.js 20+, Express |
| Main database | MongoDB + Mongoose |
| Relational schema | MySQL (schema in `server/sql/schema.sql`) |
| Authentication | JWT, bcrypt, role-based authorization |
| Validation/security | Zod, Helmet, CORS, rate limiting |
| Tests | Vitest, Testing Library, Node test runner |
| CI | GitHub Actions |

## Run locally

### 1. Frontend

From the repository root:

```bash
cp .env.example .env
npm install
npm run dev
```

Frontend default: http://localhost:5173

### 2. API

In another terminal:

```bash
cd server
cp .env.example .env
npm install
npm run dev
```

API default: http://localhost:5000

Set `MONGODB_URI` to a local MongoDB instance or MongoDB Atlas connection string. Set `CLIENT_URL` to the frontend origin. Use a long, unique random `JWT_SECRET`; never commit real secrets.

### 3. Create the first administrator

After configuring the server environment:

```bash
cd server
npm run seed:admin -- "Platform Admin" admin@example.com "Use-A-Long-Unique-Password"
```

The seed command creates or updates the supplied admin account. Change the example credentials and keep them private.

## Tests and production build

Frontend:

```bash
npm run build
npm test
```

Backend:

```bash
cd server
npm test
```

GitHub Actions runs frontend build/tests and backend tests for pushes to feature branches and pull requests to main.

## API overview

- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- `GET /api/courses`, `GET /api/courses/:id`, course create/update/publish/archive endpoints
- `POST /api/enrollments/:courseId`, `GET /api/enrollments/mine`, lesson completion endpoint
- `GET /api/instructor/courses`, `GET /api/instructor/students`
- `/api/assignments` for assignment creation, learner submission and instructor grading
- `GET /api/certificates/mine` for completed-course certificate records
- `/api/admin` for platform overview, users, roles, moderation and reports
- `GET /api/health` for service health

Protected API endpoints require an `Authorization: Bearer <token>` header. Public registration always creates a student; instructor/admin roles must be assigned by an administrator.

## Data model

MongoDB models: User, Course, Enrollment, Assignment and Submission. The MySQL schema defines users, course catalog and enrollments with foreign keys and indexes.

## Current implementation notes

The core API, authentication flow, role-aware navigation, student course catalogue, instructor course creation and dashboard foundations are implemented. Some screens—such as full lesson editing, detailed learner profile/settings, quiz authoring, payment processing, file/video hosting, email verification, password reset and downloadable PDF certificate rendering—remain extension work and are not represented as completed functionality. Configure production-grade secrets, database backups, HTTPS, monitoring and deployment settings before real-world use.
