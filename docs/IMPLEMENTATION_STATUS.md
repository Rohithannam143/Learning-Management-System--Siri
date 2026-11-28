# Implementation status

## Implemented in this branch

- Responsive React/TypeScript frontend with public landing, student, instructor and administrator views.
- JWT login and student registration connected to the Express API.
- MongoDB models for users, courses, enrollments, assignments, submissions, quizzes and quiz attempts.
- Password hashing, profile editing, password changes with current-password verification, role checks, request validation, security headers and auth rate limiting.
- Published course catalogue, enrollment, lesson completion and live student progress.
- Instructor course creation, lesson authoring, publishing and learner roster API.
- Assignment authoring, learner submissions and instructor grading API.
- Quiz authoring API with draft/published states, server-side answer validation and scoring, and instructor attempt reports.
- Student quiz catalogue and interactive quiz attempts with server-calculated results.
- Admin overview, user/role/status controls, course moderation and reports API.
- MySQL reference schema, Dockerfile, Render blueprint and Vercel SPA routing.
- GitHub Actions workflow for frontend build/tests and backend tests.

## Release checklist

- [ ] Configure MongoDB Atlas and a unique JWT secret.
- [ ] Create the initial administrator using the seed script.
- [ ] Set the production frontend origin in the API's CLIENT_URL.
- [ ] Set VITE_API_URL to the deployed API URL before building the frontend.
- [ ] Deploy the API and frontend; verify /api/health and authentication against the production database.
- [ ] Review dependency audit findings and update vulnerable packages.
- [ ] Configure backups, HTTPS, monitoring, email delivery and privacy/legal pages.
- [ ] Configure an email provider before enabling email verification and password-reset flows.
- [ ] Complete browser/device QA and user acceptance testing.

## Remaining product work

Payment integration, hosted media/file storage, email verification, email-based password recovery, downloadable PDF certificates, detailed learning calendar and help/support content remain outstanding.
