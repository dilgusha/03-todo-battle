import { TodoModel } from "../models/todo.model";
import { ITodo, IUser } from "../types/api.types";

export const ACHIEVEMENTS = [
    {
        id: "first_steps",
        name: "First Steps",
        description: "Created your first todo",
        icon: "🏃‍♂️",
        condition: (user: IUser, todos: ITodo[]) => todos.length >= 1
    },
    {
        id: "beginner",
        name: "Beginner",
        description: "Completed 10 todos",
        icon: "📚",
        condition: (user: IUser) => user.completedTodos >= 10
    },
    {
        id: "week_warrior",
        name: "Week Warrior",
        description: "Achieved a 7-day streak",
        icon: "⚔️",
        condition: (user: IUser) => user.streak >= 7
    },
    {
        id: "level_5_hero",
        name: "Level 5 Hero",
        description: "Reached level 5",
        icon: "🛡️",
        condition: (user: IUser) => user.level >= 5
    },
    {
        id: "perfectionist",
        name: "Perfectionist",
        description: "Completed all high priority todos",
        icon: "🏆",
        condition: async (user: IUser) => {
            const totalHigh = await TodoModel.countDocuments({
                userId: user.id,
                priority: "high"
            });
            const completedHigh = await TodoModel.countDocuments({
                userId: user.id,
                priority: "high",
                isCompleted: true
            });
            return totalHigh > 0 && totalHigh === completedHigh;
        }
    }
];

