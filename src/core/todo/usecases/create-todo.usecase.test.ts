import { makeTestDrizzleTodoRepository } from "@/core/__tests__/utils/make-test-drizzle-todo-repository";
import type { InvalidTodo, ValidTodo } from "../schemas/todo.contract";
import { createTodoUsecase } from "./create-todo-usecase";

describe("createTodoUsecase (integration)", () => {
   beforeEach(async () => {
      const { cleanTodoTableDb } = await makeTestDrizzleTodoRepository();
      await cleanTodoTableDb();
   });

   afterAll(async () => {
      const { cleanTodoTableDb } = await makeTestDrizzleTodoRepository();
      await cleanTodoTableDb();
   });

   test("Should return error if validation failed", async () => {
      const createResult = (await createTodoUsecase("")) as InvalidTodo;

      expect(createResult.success).toBe(false);
      expect(createResult.errors.length).greaterThan(0);
   });

   test("Should return TODO if validation pass", async () => {
      const createResult = (await createTodoUsecase(
         "Lorem ipsum",
      )) as ValidTodo;

      expect(createResult.success).toBe(true);
      expect(createResult.todo).toStrictEqual({
         id: expect.any(String),
         description: "Lorem ipsum",
         createdAt: expect.any(String),
      });
   });

   test("Should return error if repository failed", async () => {
      const staticDescription = "Hi, i am tony stark!";

      (await createTodoUsecase(staticDescription)) as ValidTodo;

      const createResult = (await createTodoUsecase(
         staticDescription,
      )) as InvalidTodo;

      expect(createResult.success).toBe(false);
      expect(createResult.errors).toStrictEqual([
         "Ja existe um ID ou Descrição registrados",
      ]);
   });
});
