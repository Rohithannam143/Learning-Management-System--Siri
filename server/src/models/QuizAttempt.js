import mongoose from "mongoose";

const quizAttemptSchema = new mongoose.Schema({
  quiz: { type: mongoose.Schema.Types.ObjectId, ref: "Quiz", required: true, index: true },
  student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  answers: [{ question: { type: mongoose.Schema.Types.ObjectId, required: true }, selectedOption: { type: Number, min: 0 } }],
  score: { type: Number, required: true, min: 0 },
  total: { type: Number, required: true, min: 1 },
  percentage: { type: Number, required: true, min: 0, max: 100 },
  passed: { type: Boolean, required: true },
  submittedAt: { type: Date, default: Date.now },
}, { timestamps: true });

quizAttemptSchema.index({ quiz: 1, student: 1, submittedAt: -1 });
export default mongoose.model("QuizAttempt", quizAttemptSchema);
