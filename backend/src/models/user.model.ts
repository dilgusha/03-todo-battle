import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: String,
    level: { type: Number, default: 1 },
    currentXP: { type: Number, default: 0 },
    xpToNextLevel: { type: Number, default: 100 },
    totalXP: { type: Number, default: 0 },
    completedTodos: { type: Number, default: 0 },
    streak: { type: Number, default: 0 },
    lastCompletedDate: Date,
    achievements: { type: [String], default: [] },
    todos: [{ type: mongoose.Schema.Types.ObjectId, ref: "Todo" }],
    dailyQuest: {
      task: { type: String, default: '' },
      target: { type: Number, default: 1 },
      completed: { type: Number, default: 0 },
      date: { type: Date, default: Date.now }
    }

  },
  { timestamps: true }
);

export const UserModel = mongoose.model("User", userSchema);
