import { CreateUserDto } from "../dtos/create-user.dto";
import { ACHIEVEMENTS } from "../logic/achievements";
import { UserModel } from "../models/user.model";

export const getUsers = async () => {
    return await UserModel.find();
};
export const searchUsers = async (query: string) => {
    return await UserModel.find({ name: { $regex: query, $options: "i" } });

}
export const getUserProfile = async (userId: string) => {
    const userDoc = await UserModel.findById(userId);
    if (!userDoc) throw new Error("User not found");
    return userDoc;
};


export const getAchievements = async (userId: string) => {
    const user = await UserModel.findById(userId);
    if (!user) throw new Error("User not found");

    const unlocked = ACHIEVEMENTS.filter(a => user.achievements.includes(a.id));
    const locked = ACHIEVEMENTS.filter(a => !user.achievements.includes(a.id));

    return {
        unlocked: unlocked.map(a => ({
            id: a.id,
            name: a.name,
            description: a.description,
            icon: a.icon
        })),
        locked: locked.map(a => ({
            id: a.id,
            name: a.name,
            description: a.description,
            icon: a.icon
        })),
    };
};

export const getDailyQuest = async (userId: string) => {
    const user = await UserModel.findById(userId);
    if (!user) throw new Error("User not found");

    const today = new Date().toDateString();

    if (!user.dailyQuest || user.dailyQuest.date.toDateString() !== today) {
        const target = Math.floor(Math.random() * 5) + 1; 
        user.dailyQuest = { task: "Complete todos", target, completed: 0, date: new Date() };
        await user.save();
    }

    return user.dailyQuest;
};



export const createUser = async (body: CreateUserDto) => {
    const newUser = await UserModel.create(body);
    return newUser;
};

export const updateUser = async (userId: string, updateData: Partial<CreateUserDto>) => {
    const updatedUser = await UserModel.findByIdAndUpdate(userId, updateData, { new: true });
    if (!updatedUser) throw new Error("User not found");
    return updatedUser;
};

export const deleteUser = async (userId: string) => {
    const deletedUser = await UserModel.findByIdAndDelete(userId);
    if (!deletedUser) throw new Error("User not found");
    return deletedUser;
};
