import { TodoService } from "../services/todo.service";
const todoService = new TodoService();
export class TodoController {
    async getTodos(req, res) {
        const todos = await todoService.getTodos(req.params.userId);
        res.json(todos);
    }
    async createTodo(req, res) {
        const newTodo = await todoService.createTodo(req.params.userId, req.body);
        res.json(newTodo);
    }
    async completeTodo(req, res) {
        const data = await todoService.completeTodo(req.params.userId, req.params.todoId);
        res.json(data);
    }
    async deleteTodo(req, res) {
        await todoService.deleteTodo(req.params.todoId, req.params.userId);
        res.json({ message: "Todo deleted" });
    }
}
