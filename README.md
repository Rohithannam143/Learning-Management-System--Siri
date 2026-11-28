# EduSphere LMS

A role-based Online Learning Management System built to align with the SparkIIT Full-Stack Web Development assessment. The application uses React, Bootstrap, Node.js, Express, MongoDB and MySQL, with JWT authentication and bcrypt password hashing.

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
| Authentication | JSON Web Tokens (JWT) |
| Password security | bcryptjs password hashing |
| Authorization | Student, instructor and administrator roles with custom Express middleware |
| Validation/security | Zod, Helmet, CORS, rate limiting and dotenv |
| Deployment | GitHub Pages frontend, Render API and MongoDB Atlas |

## Roles and capabilities

- **Student:** register/login, discover published courses, enroll, complete lessons, track progress, take quizzes, submit assignments and view printable completion certificates.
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

Set `VITE_API_URL` to your API URL plus `/api`. The default is `http://localhost:5000/api`.

### 2. Backend

In another terminal:

```bash
cd server
cp .env.example .env
npm install
npm run dev
```

Configure `MONGODB_URI`, `JWT_SECRET` (at least 32 characters), `CLIENT_URL`, and optional `BCRYPT_ROUNDS`. Never commit real credentials.

### 3. Create the first administrator

```bash
cd server
npm run seed:admin -- "Platform Admin" admin@example.com "Use-A-Long-Unique-Password"
```

The seed command stores a bcrypt hash and assigns the administrator role. Keep the credentials private.

## Deployment

- **Database:** Create a MongoDB Atlas cluster and least-privilege database user. Add the Atlas connection string as Render's `MONGODB_URI`.
- **Backend:** Deploy using `render.yaml`. Set `CLIENT_URL` to the exact frontend origin. Render generates a secure `JWT_SECRET`; retain it across deploys so existing tokens remain valid.
- **Frontend:** Deploy with GitHub Pages. Set the GitHub Actions repository variable `VITE_API_URL` to the deployed API origin plus `/api`.
- **Secrets:** Keep `MONGODB_URI` and `JWT_SECRET` in Render environment settings, never in frontend variables or Git.

## Checks

```bash
npm install
npm run build
npm test
cd server && npm install && npm test
```

GitHub Actions runs frontend build/tests and backend tests for feature-branch pushes and pull requests to main.

## API overview

- `POST /api/auth/register` — creates a student account and returns a JWT.
- `POST /api/auth/login` — verifies the bcrypt password hash and returns a JWT.
- `GET /api/auth/me`, `PATCH /api/auth/profile`, `PATCH /api/auth/password`.
- `GET /api/courses`, `GET /api/courses/:id`, course create/update/publish/archive endpoints.
- `POST /api/enrollments/:courseId`, `GET /api/enrollments/mine`, lesson completion endpoint.
- `GET /api/instructor/courses`, `GET /api/instructor/students`.
- `/api/assignments` for assignment creation, learner submission and instructor grading.
- `/api/quizzes` for instructor authoring and student attempts.
- `GET /api/certificates/mine` for completed-course certificate records.
- `/api/admin` for platform overview, users, roles, moderation and reports.
- `GET /api/health` for service health.

Protected API endpoints require `Authorization: Bearer <JWT>`. The API verifies token signature, algorithm, issuer, audience and expiry, then loads the current user and role from MongoDB. Public registration always creates a student; instructor/admin roles must be assigned by an administrator.

## Current scope and production checklist

The core LMS workflows and assessment technology requirements are implemented in the feature branch. Before real-world use, configure Atlas and Render, deploy the frontend with the correct API URL, test all roles and CRUD workflows against the live database, review dependency audit findings, configure backups/monitoring and complete browser/device QA. Payment processing, hosted media/file storage, a detailed learning calendar, help/support content and server-generated PDF certificates are not included. Certificates currently use the browser print/save-to-PDF flow.
