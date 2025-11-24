import { Types } from "mongoose";

export interface Todo {
    id: string;
    userId: string;
    title: string;
    description?: string;
    priority: "low" | "medium" | "high";
    isCompleted: boolean;
    xpReward: number;
    createdAt: Date;
    completedAt?: Date;
}

export interface User {
    id: string;
    name: string;
    level: number;
    currentXP: number;
    xpToNextLevel: number;
    totalXP: number;
    completedTodos: number;
    streak: number;
    lastCompletedDate?: Date;
    achievements: string[];
}


export interface Achievement {
    id: string;
    name: string;
    description: string;
    icon: string;
    condition: (user: User) => boolean;
}

export interface IUser {
    id: string;                
    name?: string | null;
    level: number;
    currentXP: number;
    xpToNextLevel: number;
    totalXP: number;
    completedTodos: number;
    streak: number;
    lastCompletedDate?: Date | null;
    achievements: string[];   
}



export interface ITodo {
    userId: string;
    priority: "low" | "medium" | "high";
    isCompleted: boolean;
}
