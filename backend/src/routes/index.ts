
import { Router } from "express";
import todoRoutes from "../routes/todo.route";
import userRoutes from "../routes/user.route";

const router = Router();

router.use("/todos", todoRoutes);
router.use("/users", userRoutes);

export default router;