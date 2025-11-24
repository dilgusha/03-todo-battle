import mongoose, { Mongoose } from "mongoose";

const todoSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    description: { type: String },
    priority: { type: String, enum: ["low", "medium", "high"], default: "low" },
    isCompleted: { type: Boolean, default: false },
    xpReward: { type: Number, default: 0 },
    completedAt: { type: Date }
  },
  { timestamps: true }
);

export const TodoModel = mongoose.model("Todo", todoSchema);
