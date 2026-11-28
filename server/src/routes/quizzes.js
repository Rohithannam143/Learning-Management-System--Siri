import { Router } from "express";
import { z } from "zod";
import Quiz from "../models/Quiz.js";
import QuizAttempt from "../models/QuizAttempt.js";
import Course from "../models/Course.js";
import Enrollment from "../models/Enrollment.js";
import { authenticate, authorize } from "../middleware/auth.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();
router.use(authenticate);

const questionInput = z.object({
  prompt: z.string().trim().min(5).max(1000),
  options: z.array(z.string().trim().min(1).max(300)).min(2).max(6),
  correctOption: z.number().int().min(0),
  explanation: z.string().max(2000).optional(),
}).refine(q => q.correctOption < q.options.length, { message: "Correct option is outside the choices", path: ["correctOption"] });

router.get("/course/:courseId", asyncHandler(async (req, res) => {
  const course = await Course.findById(req.params.courseId);
  if (!course) return res.status(404).json({ message: "Course not found" });
  const owner = req.user.role === "admin" || String(course.instructor) === req.user.id;
  const enrolled = await Enrollment.exists({ course: course.id, student: req.user.id, status: "active" });
  if (!owner && !enrolled) return res.status(403).json({ message: "Enroll in this course to view quizzes" });
  const filter = { course: course.id };
  if (!owner) filter.status = "published";
  const items = await Quiz.find(filter).select("-questions.correctOption -questions.explanation").sort({ createdAt: -1 });
  res.json({ items });
}));

router.post("/course/:courseId", authorize("instructor", "admin"), asyncHandler(async (req, res) => {
  const course = await Course.findById(req.params.courseId);
  if (!course || (req.user.role !== "admin" && String(course.instructor) !== req.user.id)) {
    return res.status(404).json({ message: "Course not found or not yours" });
  }
  const parsed = z.object({
    title: z.string().trim().min(3).max(140),
    description: z.string().max(2000).optional(),
    questions: z.array(questionInput).min(1).max(50),
    passPercentage: z.number().min(0).max(100).optional(),
    status: z.enum(["draft", "published"]).optional(),
  }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ message: "Invalid quiz details", errors: parsed.error.flatten().fieldErrors });
  const quiz = await Quiz.create({ ...parsed.data, course: course.id, instructor: req.user.id });
  res.status(201).json({ quiz });
}));

router.get("/:id", asyncHandler(async (req, res) => {
  const quiz = await Quiz.findById(req.params.id);
  if (!quiz) return res.status(404).json({ message: "Quiz not found" });
  const owner = req.user.role === "admin" || String(quiz.instructor) === req.user.id;
  const enrolled = await Enrollment.exists({ course: quiz.course, student: req.user.id, status: "active" });
  if (!owner && (!enrolled || quiz.status !== "published")) return res.status(403).json({ message: "Quiz is not available" });
  const data = quiz.toObject();
  if (!owner) data.questions = data.questions.map(({ correctOption, explanation, ...question }) => question);
  res.json({ quiz: data });
}));

router.post("/:id/attempts", authorize("student"), asyncHandler(async (req, res) => {
  const quiz = await Quiz.findOne({ _id: req.params.id, status: "published" });
  if (!quiz) return res.status(404).json({ message: "Quiz not found" });
  const enrolled = await Enrollment.exists({ course: quiz.course, student: req.user.id, status: "active" });
  if (!enrolled) return res.status(403).json({ message: "You must be enrolled to attempt this quiz" });
  const parsed = z.object({ answers: z.array(z.object({ question: z.string(), selectedOption: z.number().int().min(0) })).length(quiz.questions.length) }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ message: "Submit one answer for every question" });
  const answerMap = new Map(parsed.data.answers.map(a => [a.question, a.selectedOption]));
  if (quiz.questions.some(q => !answerMap.has(String(q._id)) || answerMap.get(String(q._id)) >= q.options.length)) {
    return res.status(400).json({ message: "One or more answers are invalid" });
  }
  const score = quiz.questions.reduce((total, q) => total + (answerMap.get(String(q._id)) === q.correctOption ? 1 : 0), 0);
  const percentage = Math.round((score / quiz.questions.length) * 100);
  const attempt = await QuizAttempt.create({
    quiz: quiz.id, student: req.user.id, answers: parsed.data.answers,
    score, total: quiz.questions.length, percentage, passed: percentage >= quiz.passPercentage,
  });
  res.status(201).json({ attempt: { id: attempt.id, score, total: attempt.total, percentage, passed: attempt.passed, submittedAt: attempt.submittedAt } });
}));

router.get("/:id/attempts", authorize("instructor", "admin"), asyncHandler(async (req, res) => {
  const quiz = await Quiz.findById(req.params.id);
  if (!quiz) return res.status(404).json({ message: "Quiz not found" });
  if (req.user.role !== "admin" && String(quiz.instructor) !== req.user.id) return res.status(403).json({ message: "Not your quiz" });
  const items = await QuizAttempt.find({ quiz: quiz.id }).populate("student", "name email").sort({ submittedAt: -1 });
  res.json({ items });
}));

export default router;
