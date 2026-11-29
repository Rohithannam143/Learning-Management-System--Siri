# EduSphere LMS — implementation status

This project implements SparkIIT Project 2: Online Learning Management System.

## Authentication security
- JWT access tokens and bcrypt password hashing.
- Signup requires Cloudflare Turnstile CAPTCHA and a 6-digit email OTP before the user record is created.
- Login requires CAPTCHA, password verification and a second email OTP before a JWT is issued.
- OTPs are hashed at rest, expire after 10 minutes, have a 60-second resend cooldown and a five-attempt limit.
- Email is sent through Resend. Configure `TURNSTILE_SECRET_KEY`, `RESEND_API_KEY` and `MAIL_FROM` in the backend environment.
- Do not use production authentication until those values are configured and a live email/CAPTCHA test succeeds.

## Existing LMS modules
See the application routes and API route modules for course catalogue, enrollment, lesson progress, instructor course authoring, quizzes, assignments, grading, administration, reports and certificates.

## Local setup
1. Install root and server dependencies with `npm install` in each directory.
2. Copy `server/.env.example` to `server/.env` and configure MongoDB, JWT, Turnstile and Resend.
3. Set `VITE_API_URL=http://localhost:5000/api` in the frontend environment.
4. Run the API from `server` using `npm run dev`; run the frontend from the repository root using `npm run dev`.
5. Run frontend tests/build at the root and backend tests in `server`.

## Project 2 alignment
React, TypeScript, Bootstrap, Express REST APIs, MongoDB, MySQL reference schema and queries, JWT, bcrypt, role-based authorization, environment configuration and deployment workflows are represented in this repository. MySQL is reference/model/query material; live transactional application persistence is MongoDB.
