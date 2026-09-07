import { eq } from "drizzle-orm";
import { DrizzleTodoRepository } from "@/core/todo/repositories/drizzle-todo-repository";
import { drizzleDatabase } from "@/db";

export async function makeTestDrizzleTodoRepository() {
   const { db, todoTable } = drizzleDatabase;
   const repository = new DrizzleTodoRepository(db);
   const todos = makeTestTodos()

   const insertTodoDb = () => db.insert(todoTable);

   const deleteTodoDb = (todoId: string) =>
      db.delete(todoTable).where(eq(todoTable.id, todoId));

   const cleanTodoTableDb = () => db.delete(todoTable);

   return {
      todos,
      repository,
      insertTodoDb,
      deleteTodoDb,
      cleanTodoTableDb,
   };
}

export const makeTestTodos = () => {
   return Array.from({ length: 5 }).map((_, index) => {
      const newTodo = {
         id: index.toString(),
         description: `Todo ${index}`,
         createdAt: `date ${index}`,
      };

      return newTodo;
   });
};

export const insertTestTodos = async () => {
   const { insertTodoDb } = await makeTestDrizzleTodoRepository();
   const todos = makeTestTodos();

   await insertTodoDb().values(todos);

   return todos;
};
