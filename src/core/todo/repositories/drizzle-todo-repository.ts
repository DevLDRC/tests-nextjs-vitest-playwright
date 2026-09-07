import { eq } from "drizzle-orm";
import type { drizzleDatabase } from "@/db";
import { todoTable } from "../schemas/drizzle.todo-table.schema";
import type { Todo, ValidatedTodoDto } from "../schemas/todo.contract";
import type { TodoRepository } from "./todo.contract.repository";

export class DrizzleTodoRepository implements TodoRepository {
   private readonly db: drizzleDatabase;

   constructor(db: drizzleDatabase) {
      this.db = db;
   }

   async findAll(): Promise<Todo[]> {
      const todos = await this.db.query.todo.findMany({
         orderBy: (todos, { desc }) => [
            desc(todos.createdAt),
            desc(todos.description),
         ],
      });

      return todos;
   }

   async create(newTodoDatas: Todo): Promise<ValidatedTodoDto> {
      const existingTodo = await this.db.query.todo.findFirst({
         where: (tableTodos, { or, eq }) => {
            or(
               eq(tableTodos.id, newTodoDatas.id),
               eq(tableTodos.description, newTodoDatas.description),
            );
         },
      });

      if (existingTodo) {
         return {
            success: false,
            errors: ["Ja existe um ID ou Descrição registrados"],
         };
      }

      await this.db.insert(todoTable).values(newTodoDatas);

      return {
         success: true,
         todo: newTodoDatas,
      };
   }

   async remove(todoId: string): Promise<ValidatedTodoDto> {
      const existingTodo = await this.db.query.todo.findFirst({
         where: (tableTodos, { eq }) => eq(tableTodos.id, todoId),
      });

      if (!existingTodo) {
         return {
            success: false,
            errors: ["Todo não existe"],
         };
      }

      await this.db.delete(todoTable).where(eq(todoTable.id, todoId));

      return {
         success: true,
         todo: existingTodo,
      };
   }
}
