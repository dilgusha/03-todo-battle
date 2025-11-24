import { TodoModel } from "../db/todo.model";
export const ACHIEVEMENTS = [
    {
        id: "first_steps",
        condition: (user, todos) => todos.length >= 1
    },
    {
        id: "beginner",
        condition: (user) => user.completedTodos >= 10
    },
    {
        id: "week_warrior",
        condition: (user) => user.streak >= 7
    },
    {
        id: "level_5_hero",
        condition: (user) => user.level >= 5
    },
    {
        id: "perfectionist",
        condition: async (user) => {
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
