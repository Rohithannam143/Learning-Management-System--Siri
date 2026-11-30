# EduSphere LMS — implementation status

This project implements SparkIIT Project 2: Online Learning Management System.

## Authentication
- Registration creates an active student account immediately after validating name, email and password.
- Login uses email and password; passwords are verified against bcrypt hashes.
- Successful registration/login returns a signed JWT access token.
- Authenticated profile and password-management endpoints remain available.
- API authentication routes retain rate limiting.
- Email OTP, Resend, Nodemailer and Cloudflare Turnstile are not part of the current authentication flow. No mail provider or CAPTCHA keys are required.
- Email ownership is not verified in this simplified flow; add an email-verification process before relying on verified email addresses for sensitive account recovery.

## Existing LMS modules
See the application routes and API route modules for course catalogue, enrollment, lesson progress, instructor course authoring, quizzes, assignments, grading, administration, reports and certificates.

## Local setup
1. Install root and server dependencies with `npm install` in each directory.
2. Copy `server/.env.example` to `server/.env` and configure MongoDB and a long random JWT secret.
3. Set `VITE_API_URL=http://localhost:5000/api` in the frontend environment.
4. Run the API from `server` using `npm run dev`; run the frontend from the repository root using `npm run dev`.
5. Run frontend tests/build at the root and backend tests in `server`.

## Project 2 alignment
React, TypeScript, Bootstrap, Express REST APIs, MongoDB, MySQL reference schema and queries, JWT, bcrypt, role-based authorization, environment configuration and deployment workflows are represented in this repository. MySQL is reference/model/query material; live transactional application persistence is MongoDB.
