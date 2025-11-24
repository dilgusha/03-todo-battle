import { Router } from "express";
import { TodoController } from "../controllers/todo.controller";
const router = Router();
const controller = new TodoController();
router.get("/:userId", controller.getTodos.bind(controller));
router.post("/:userId", controller.createTodo.bind(controller));
router.post("/:userId/:todoId/complete", controller.completeTodo.bind(controller));
router.delete("/:userId/:todoId", controller.deleteTodo.bind(controller));
export default router;
