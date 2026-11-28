# Implementation status

## Implemented

- Responsive React + TypeScript frontend with Bootstrap 5, reusable components, routing and role-aware student, instructor and administrator workspaces.
- JWT registration/login, bcrypt password hashing, profile editing, password change and database-backed role authorization.
- MongoDB/Mongoose models and REST APIs for users, courses, lessons, enrollments, assignments, submissions, quizzes and quiz attempts.
- Course discovery, course details, enrollment, lesson completion and progress tracking.
- Instructor course and lesson authoring, publishing, learner roster, assignments, grading, quiz authoring and quiz attempt reports.
- Administrator overview, user/role/status management, course moderation and aggregate reports.
- Student certificates with browser print/save-to-PDF.
- MySQL normalized reference schema and SQL JOIN, GROUP BY, HAVING and aggregation examples.
- dotenv configuration, Dockerfile, Render blueprint, Vercel SPA routing and GitHub Actions frontend/backend CI.

## Assessment mapping

| Assessment topic | Implementation |
|---|---|
| HTML, CSS, JavaScript, Bootstrap | Responsive React UI using HTML, CSS, TypeScript/JavaScript and Bootstrap 5 |
| Reusable React components and props | Shared component and layout architecture |
| Registration/login forms | JWT-backed registration and login |
| API integration | Shared frontend API client connected to Express |
| React Testing Library | Vitest and Testing Library |
| Node.js and Express | REST API on Node.js/Express |
| Course/student management | Course, enrollment, student, instructor and admin APIs |
| MongoDB CRUD | Mongoose models and REST workflows |
| MySQL models and SQL | Normalized schema plus JOIN and aggregation examples |
| JWT and bcrypt | Signed JWTs and bcrypt password hashes |
| Role-based authorization | Database-backed roles and custom middleware |
| dotenv and deployment | Environment templates, Render blueprint, GitHub Pages workflow |

## Required production activation

The source code and CI are implemented, but production is **not live-verified** until the repository owner configures external infrastructure:

1. Create a MongoDB Atlas cluster and database user. Add its connection URI as Render `MONGODB_URI`.
2. Deploy the API using `render.yaml`. Set `CLIENT_URL` to the exact GitHub Pages or Vercel frontend origin. Keep Render's generated `JWT_SECRET` private and persistent.
3. Set GitHub repository variable `VITE_API_URL` to the deployed API origin ending in `/api`. The Pages workflow now deliberately fails if this variable is missing or is not HTTPS, rather than silently publishing a frontend that calls localhost.
4. Enable GitHub Pages with GitHub Actions as its source, or deploy the frontend to Vercel. Vite automatically uses the GitHub Pages project subpath only inside GitHub Actions builds and `/` for Vercel/local builds.
5. Create the first administrator from the server directory using `npm run seed:admin -- "Admin Name" admin@example.com "A-Long-Unique-Password"`.
6. Verify `/api/health`, student registration/login, instructor/admin role access, course CRUD, enrollments, lessons, quizzes, assignments, grading and certificates against the deployed database.
7. Configure backups, monitoring, privacy/terms pages and perform browser/device QA.

Never commit or paste database credentials or JWT secrets into source control or chat.

## Deliberate scope limits

Payment processing, hosted video/file storage, email verification and password recovery, and server-generated PDF certificates are not included. The current certificate flow uses browser print/save-to-PDF. These require additional external providers or product decisions and are not prerequisites for the stated core LMS assessment.
