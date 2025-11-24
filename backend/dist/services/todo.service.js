import { TodoModel } from "../db/todo.model";
import { UserModel } from "../db/user.model";
import { calculateBaseXp, applyStreakBonus, checkLevelUp, xpForNextLevel } from "../logic/xp";
import { ACHIEVEMENTS } from "../logic/achievements";
import { Types } from "mongoose";
export class TodoService {
    async getTodos(userId) {
        return await TodoModel.find({ userId });
    }
    async createTodo(userId, data) {
        const priority = data.priority || "low";
        const baseXp = calculateBaseXp(priority);
        return await TodoModel.create({
            ...data,
            priority,
            userId,
            xpReward: baseXp
        });
    }
    async deleteTodo(id, userId) {
        return await TodoModel.deleteOne({ _id: id, userId });
    }
    async completeTodo(userId, todoId) {
        // Todo tapılır
        const todo = await TodoModel.findOne({
            _id: new Types.ObjectId(todoId),
            userId: new Types.ObjectId(userId)
        });
        if (!todo)
            throw new Error("Todo not found");
        const userDoc = await UserModel.findById(userId);
        if (!userDoc)
            throw new Error("User not found");
        const today = new Date();
        // Streak
        let last = userDoc.lastCompletedDate ? new Date(userDoc.lastCompletedDate) : null;
        if (!last)
            userDoc.streak = 1;
        else {
            const diff = Math.floor((Date.parse(today.toDateString()) - Date.parse(last.toDateString())) / (1000 * 3600 * 24));
            if (diff === 1)
                userDoc.streak += 1;
            else if (diff > 1)
                userDoc.streak = 1;
        }
        userDoc.lastCompletedDate = today;
        // XP
        const baseXp = calculateBaseXp(todo.priority);
        const xp = applyStreakBonus(baseXp, userDoc.streak);
        userDoc.currentXP += xp;
        userDoc.totalXP += xp;
        userDoc.completedTodos++;
        const { leveled, newLevel, leftoverXp } = checkLevelUp(userDoc);
        if (leveled) {
            userDoc.level = newLevel;
            userDoc.currentXP = leftoverXp;
            userDoc.xpToNextLevel = xpForNextLevel(newLevel);
        }
        // Todo update
        todo.isCompleted = true;
        todo.completedAt = today;
        todo.xpReward = xp;
        await todo.save();
        await userDoc.save();
        // ACHIEVEMENTS — düz format
        const userForAchievements = {
            id: userDoc._id.toString(),
            name: userDoc.name,
            level: userDoc.level,
            currentXP: userDoc.currentXP,
            xpToNextLevel: userDoc.xpToNextLevel,
            totalXP: userDoc.totalXP,
            completedTodos: userDoc.completedTodos,
            streak: userDoc.streak,
            lastCompletedDate: userDoc.lastCompletedDate,
            achievements: userDoc.achievements
        };
        const todosRaw = await TodoModel.find({ userId: userDoc._id });
        const allTodos = todosRaw.map(t => ({
            id: t._id.toString(),
            userId: t.userId.toString(),
            title: t.title,
            description: t.description,
            priority: t.priority,
            isCompleted: t.isCompleted,
            xpReward: t.xpReward,
            completedAt: t.completedAt || null
        }));
        for (const a of ACHIEVEMENTS) {
            if (!userDoc.achievements.includes(a.id)) {
                const ok = await a.condition(userForAchievements, allTodos);
                if (ok)
                    userDoc.achievements.push(a.id);
            }
        }
        await userDoc.save();
        return { todo, user: userDoc, gainedXp: xp };
    }
}
