-- Assessment SQL practice queries for the normalized MySQL reference schema.
USE edusphere;

-- 1. List published courses with instructor names (INNER JOIN).
SELECT c.id, c.title, c.category, c.level, u.name AS instructor_name
FROM course_catalog AS c
INNER JOIN users AS u ON u.id = c.instructor_id
WHERE c.status = 'published'
ORDER BY c.created_at DESC;

-- 2. Show student enrollments and course progress (multiple JOINs).
SELECT u.name AS student_name, u.email, c.title AS course_title,
       e.progress, e.enrolled_at
FROM enrollments AS e
INNER JOIN users AS u ON u.id = e.student_id
INNER JOIN course_catalog AS c ON c.id = e.course_id
ORDER BY u.name, c.title;

-- 3. Aggregate enrollment counts and average progress by course.
SELECT c.id, c.title, COUNT(e.id) AS total_students,
       COALESCE(ROUND(AVG(e.progress), 2), 0) AS average_progress
FROM course_catalog AS c
LEFT JOIN enrollments AS e ON e.course_id = c.id
GROUP BY c.id, c.title
ORDER BY total_students DESC;

-- 4. Count active users by role (GROUP BY aggregation).
SELECT role, COUNT(*) AS user_count
FROM users
WHERE status = 'active'
GROUP BY role;

-- 5. Find students enrolled in more than one course (HAVING).
SELECT u.id, u.name, COUNT(e.course_id) AS enrolled_courses
FROM users AS u
INNER JOIN enrollments AS e ON e.student_id = u.id
WHERE u.role = 'student'
GROUP BY u.id, u.name
HAVING COUNT(e.course_id) > 1;
