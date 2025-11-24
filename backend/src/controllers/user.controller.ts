import { Request, Response } from "express";
import {
    getUsers,
    getUserProfile,
    createUser,
    updateUser,
    deleteUser,
    searchUsers,
    getAchievements,
    getDailyQuest
} from "../services/user.service";
import { CreateUserDto } from "../dtos/create-user.dto";

export const getAllUsers = async (req: Request, res: Response) => {
    try {
        const users = await getUsers();
        res.json(users);
    } catch (err) {
        res.status(500).json({ message: (err as Error).message });
    }
};

export const userProfile = async (req: Request, res: Response) => {
    const { userId } = req.params;
    try {
        const user = await getUserProfile(userId);
        res.json(user);
    } catch (err) {
        res.status(404).json({ message: (err as Error).message });
    }
};

export const create = async (req: Request, res: Response) => {
    const body: CreateUserDto = req.body;
    try {
        const user = await createUser(body);
        res.status(201).json(user);
    } catch (err) {
        res.status(500).json({ message: (err as Error).message });
    }
};

export const getDailyQuestC = async (req: Request, res: Response) => {
    const { userId } = req.params;
    try {
        const dailyQuest = await getDailyQuest(userId);
        res.json(dailyQuest);
    } catch (err) {
        res.status(404).json({ message: (err as Error).message });
    }
};

export const getUserAchievements = async (req: Request, res: Response) => {
    try {
        const userId = req.params.userId;
        const achievements = await getAchievements(userId);
        res.json(achievements);
    } catch (err: any) {
        res.status(500).json({ error: err.message });
    }
};

export const update = async (req: Request, res: Response) => {
    const { userId } = req.params;
    const updateData: Partial<CreateUserDto> = req.body;
    try {
        const user = await updateUser(userId, updateData);
        res.json(user);
    } catch (err) {
        res.status(404).json({ message: (err as Error).message });
    }
};
export const search = async (req: Request, res: Response) => {
    const { query } = req.params;

    try {
        const user = await searchUsers(query)

        res.json(user);
    } catch (err) {
        res.status(500).json({ message: (err as Error).message });
    }
};

export const deleteu = async (req: Request, res: Response) => {
    const { userId } = req.params;
    try {
        const user = await deleteUser(userId);
        res.json({ message: "User deleted successfully", user });
    } catch (err) {
        res.status(404).json({ message: (err as Error).message });
    }
};
