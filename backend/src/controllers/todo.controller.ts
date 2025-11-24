import { Request, Response } from "express";
import { completeTodo, createTodo, deleteTodo, getTodos } from "../services/todo.service";



export const getAllTodos = async (req: Request, res: Response) => {
  const todos = await getTodos(req.params.userId);
  res.json(todos);
}

export const create = async (req: Request, res: Response) => {
  const newTodo = await createTodo(req.params.userId, req.body);
  res.json(newTodo);
}

export const complete = async (req: Request, res: Response) => {
  const data = await completeTodo(req.params.userId, req.params.todoId);
  res.json(data);
}

export const deletet = async (req: Request, res: Response) => {
  await deleteTodo(req.params.todoId, req.params.userId);
  res.json({ message: "Todo deleted" });
}
