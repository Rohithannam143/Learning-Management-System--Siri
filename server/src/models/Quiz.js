import mongoose from "mongoose";

const questionSchema = new mongoose.Schema({
  prompt: { type: String, required: true, trim: true, maxlength: 1000 },
  options: [{ type: String, required: true, trim: true, maxlength: 300 }],
  correctOption: { type: Number, required: true, min: 0 },
  explanation: { type: String, default: "", maxlength: 2000 },
}, { _id: true });

const quizSchema = new mongoose.Schema({
  course: { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true, index: true },
  instructor: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: { type: String, required: true, trim: true, maxlength: 140 },
  description: { type: String, default: "", maxlength: 2000 },
  questions: { type: [questionSchema], validate: v => v.length >= 1 && v.length <= 50 },
  passPercentage: { type: Number, default: 60, min: 0, max: 100 },
  status: { type: String, enum: ["draft", "published", "closed"], default: "draft" },
}, { timestamps: true });

export default mongoose.model("Quiz", quizSchema);
