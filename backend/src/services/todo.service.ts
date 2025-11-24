import { TodoModel } from "../models/todo.model";
import { UserModel } from "../models/user.model";
import { calculateBaseXp, applyStreakBonus, checkLevelUp, xpForNextLevel } from "../logic/xp";
import { ACHIEVEMENTS } from "../logic/achievements";
import { CreateTodoDto } from "../dtos/create-todo.dto";
import { Types } from "mongoose";
import { ITodo, IUser } from "../types/api.types";


export const getTodos = async (userId: string) => {
    const todos = await TodoModel.find({ userId }).sort({ createdAt: -1 });
    if(!todos) return [];
    return todos;
}

export const createTodo = async (userId: string, data: CreateTodoDto) => {
    const priority = data.priority || "low";
    const baseXp = calculateBaseXp(priority);

    const todo = await TodoModel.create({
        ...data,
        priority,
        userId,
        xpReward: baseXp
    });

    await UserModel.findByIdAndUpdate(userId, {
        $push: { todos: todo._id }
    });

    return todo;

}


export const deleteTodo = async (id: string, userId: string) => {
    return await TodoModel.deleteOne({ _id: id, userId });
}

export const completeTodo = async (userId: string, todoId: string) => {
    if (!Types.ObjectId.isValid(todoId)) {
        throw new Error("Invalid todo ID");
    }

    const todo = await TodoModel.findOne({ _id: todoId, userId });
    if (!todo) throw new Error("Todo not found");

    const userDoc = await UserModel.findById(userId);
    if (!userDoc) throw new Error("User not found");

    const today = new Date();

    const last = userDoc.lastCompletedDate
        ? new Date(userDoc.lastCompletedDate)
        : null;

    if (!last) {
        userDoc.streak = 1;
    } else {
        const diff = Math.floor(
            (Date.parse(today.toDateString()) - Date.parse(last.toDateString())) /
            (1000 * 3600 * 24)
        );

        if (diff === 1) userDoc.streak += 1;
        else if (diff > 1) userDoc.streak = 1;
    }

    userDoc.lastCompletedDate = today;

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

    todo.isCompleted = true;
    todo.completedAt = today;
    todo.xpReward = xp;

    await UserModel.findByIdAndUpdate(userId, {
        $addToSet: { todos: todo._id }
    });

    await todo.save();
    await userDoc.save();

    const userForAchievements: IUser = {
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

    const todosRaw = await TodoModel.find({ userId });

    const allTodos: ITodo[] = todosRaw.map(t => ({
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
            if (ok) userDoc.achievements.push(a.id);
        }
    }

    await userDoc.save();

    return { todo, user: userDoc, gainedXp: xp };
};

