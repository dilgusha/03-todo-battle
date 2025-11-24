import { Router } from "express";
import { complete, create, deletet, getAllTodos } from "../controllers/todo.controller";

const router = Router();

router.get("/:userId", getAllTodos);
router.post("/:userId", create);
router.post("/:userId/:todoId/complete", complete);
router.delete("/:userId/:todoId", deletet);

export default router;
