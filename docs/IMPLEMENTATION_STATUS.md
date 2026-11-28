# Implementation status

## Implemented in this branch

- Responsive React/TypeScript frontend with public landing, student, instructor and administrator views.
- Firebase Authentication client integration for email/password sign-in, email verification and password-reset emails.
- Firebase Admin ID-token verification on the API; MongoDB user records remain the source of LMS roles and profile data.
- Legacy JWT endpoints retained for migration compatibility; new frontend sessions use Firebase ID tokens.
- MongoDB models for users, courses, enrollments, assignments, submissions, quizzes and quiz attempts.
- Password hashing for legacy accounts, profile editing, Firebase password changes with reauthentication, role checks, request validation, security headers and auth rate limiting.
- Published course catalogue, enrollment, lesson completion and live student progress.
- Instructor course creation, lesson authoring, publishing and learner roster API.
- Assignment authoring, learner submissions and instructor grading API.
- Quiz authoring API with draft/published states, server-side answer validation and scoring, and instructor attempt reports.
- Student quiz catalogue and interactive quiz attempts with server-calculated results.
- Admin overview, user/role/status controls, course moderation and reports API.
- Student progress overview and personalized printable completion certificates (browser print/save-to-PDF).
- MongoDB Atlas/Render and Firebase environment-variable templates, Render blueprint and GitHub Pages build configuration.
- MySQL reference schema, Dockerfile, Vercel SPA routing and GitHub Actions workflows for frontend build/tests and backend tests.

## Deployment checklist

- [ ] Create MongoDB Atlas database/user and configure its connection string as `MONGODB_URI` on Render.
- [ ] Configure Firebase Authentication Email/Password provider and authorized frontend domain.
- [ ] Add Firebase web config as GitHub Actions repository variables: `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_APP_ID`.
- [ ] Add Firebase Admin service-account values as Render secrets: `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`.
- [ ] Set Render `CLIENT_URL` to the exact deployed frontend origin; Render generates `JWT_SECRET`.
- [ ] Set GitHub Actions variable `VITE_API_URL` to the deployed API origin plus `/api`, then rebuild/deploy the frontend.
- [ ] Create the initial administrator MongoDB record using the seed script, then register/verify the same email through Firebase to link the account.
- [ ] Deploy the API and frontend; verify `/api/health`, Firebase verification/reset emails, role access and CRUD workflows against production.
- [ ] Review dependency audit findings and update vulnerable packages.
- [ ] Configure backups, HTTPS, monitoring, privacy/legal pages and operational support.
- [ ] Complete browser/device QA and user acceptance testing.

## Remaining product work

Payment integration, hosted media/file storage, a detailed learning calendar, help/support content and a server-generated downloadable certificate PDF remain outstanding. Certificates currently use the browser print/save-to-PDF flow. Production operation is not verified until cloud credentials are configured and the deployed frontend/API are tested together.
