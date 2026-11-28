# EduSphere LMS

A full-stack Online Learning Management System built as a practical implementation of the SparkIIT Full-Stack Web Development project brief.

## Product direction

- Professional white glassmorphism interface with restrained violet accents.
- Responsive layouts for desktop, tablet and mobile.
- Student, instructor and administrator experiences.
- Course, enrollment and progress workflows backed by APIs and databases.

## Technology

| Area | Technology |
| --- | --- |
| Frontend | React, TypeScript, Vite |
| UI | HTML5, CSS3, Bootstrap 5, custom glassmorphism styles |
| Backend | Node.js, Express.js, REST APIs |
| Primary database | MongoDB Atlas |
| Relational database | MySQL |
| Authentication | JWT, bcrypt, role-based authorization |
| Testing | Vitest, React Testing Library, Postman |
| Deployment | Vercel (frontend), Render (backend) |

## Project requirements

1. Responsive pages, course listings, navigation, dashboards and JavaScript interactions.
2. Reusable React components, props, forms, API integration, dynamic data and component tests.
3. Node.js and Express REST APIs for student, course and enrollment workflows.
4. MongoDB CRUD and aggregation, plus MySQL models, SQL queries, joins and normalization.
5. JWT authentication, bcrypt password hashing, role-based access and custom middleware.
6. dotenv configuration, MongoDB Atlas, deployment and live application testing.

## Frontend setup

Requires Node.js 20 or later.

```bash
npm install
npm run dev
```

Run the production build and tests:

```bash
npm run build
npm test
```

## Current implementation status

The first frontend foundation includes the public landing page, login and student registration interfaces, student dashboard, reusable course cards, course catalogue filtering, responsive navigation and an initial React Testing Library test suite.

Authentication forms and dashboard figures are currently presentation-layer foundations. They are not connected to a backend yet. The next phase adds the Express API, MongoDB models, JWT/bcrypt authentication, role permissions, instructor/admin workflows and MySQL schema/query examples.

Never commit real credentials or secrets. Backend environment variables will be documented in `.env.example` when the API service is introduced.
