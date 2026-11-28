# Implementation status

## Assessment-aligned implementation

- Responsive HTML/CSS/Bootstrap 5 frontend built with reusable React and TypeScript components.
- Student registration and login using Express REST APIs, JWT sessions and bcrypt password hashing.
- Role-based student, instructor and administrator dashboards with custom authorization middleware.
- MongoDB/Mongoose data models for users, courses, enrollments, assignments, submissions, quizzes and quiz attempts.
- Course catalogue, course details, enrollment, lesson completion and student learning progress.
- Instructor course creation, lesson authoring, publishing and learner roster API.
- Assignment authoring, learner submissions and instructor grading API.
- Quiz authoring, draft/published states, server-side answer validation/scoring and instructor attempt reports.
- Admin overview, user/role/status management, course moderation and reports API.
- Student progress overview and personalized printable completion certificates (browser print/save-to-PDF).
- MySQL relational reference schema, Dockerfile, Render blueprint, Vercel SPA routing and GitHub Actions frontend/backend checks.
- Environment configuration through dotenv and deployment environment variables.

## Assessment mapping

| Assessment topic | Project implementation |
|---|---|
| HTML, CSS, JavaScript, Bootstrap | Responsive React UI using HTML, CSS, TypeScript/JavaScript and Bootstrap 5 |
| Reusable React components and props | Component-based frontend and shared layouts |
| Registration/login forms | JWT-backed registration and login forms |
| API integration | React API client calling Express REST endpoints |
| React Testing Library | Testing Library + Vitest tests |
| Node.js and Express | Express API running on Node.js |
| Course/student management | Courses, enrollments, students and instructor/admin APIs |
| MongoDB CRUD | Mongoose models and API workflows |
| MySQL models and SQL | Relational schema in `server/sql/schema.sql` and JOIN/aggregation examples in `server/sql/queries.sql` |
| JWT and bcrypt | Signed JWT access tokens and bcrypt password hashes |
| Role-based authorization | Database-backed roles and custom Express middleware |
| dotenv and deployment | Environment templates, Render blueprint and GitHub Pages workflow |
 
## Deployment checklist

- [ ] Create MongoDB Atlas database/user and configure `MONGODB_URI` on Render.
- [ ] Set a strong generated `JWT_SECRET` on Render and retain it across deploys.
- [ ] Set Render `CLIENT_URL` to the exact deployed frontend origin.
- [ ] Set GitHub Actions variable `VITE_API_URL` to the deployed API origin plus `/api`.
- [ ] Create the initial administrator with the bcrypt seed script.
- [ ] Deploy the API and frontend; verify `/api/health`, login, role access and CRUD workflows against production.
- [ ] Review dependency audit findings and update vulnerable packages.
- [ ] Configure backups, HTTPS, monitoring and privacy/legal pages.
- [ ] Complete browser/device QA and user acceptance testing.

## Remaining product work

Payment integration, hosted media/file storage, a detailed learning calendar, help/support content and a server-generated downloadable certificate PDF remain outside the current assessment scope. Certificates currently use the browser print/save-to-PDF flow. Production operation is not verified until cloud credentials are configured and the deployed frontend/API are tested together.
