import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
    name: String,
    level: { type: Number, default: 1 },
    currentXP: { type: Number, default: 0 },
    xpToNextLevel: { type: Number, default: 100 },
    totalXP: { type: Number, default: 0 },
    completedTodos: { type: Number, default: 0 },
    streak: { type: Number, default: 0 },
    lastCompletedDate: Date,
    achievements: { type: [String], default: [] }
}, { timestamps: true });
export const UserModel = mongoose.model("User", userSchema);
