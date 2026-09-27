import {
   insertTestTodos,
   makeTestDrizzleTodoRepository,
} from "@/core/__tests__/utils/make-test-drizzle-todo-repository";
import { deleteTodoUsecase } from "./delete-todo-usecase";

describe("deleteTodoUsecase (integration)", () => {
   beforeEach(async () => {
      const { cleanTodoTableDb } = await makeTestDrizzleTodoRepository();
      await cleanTodoTableDb();
   });

   afterAll(async () => {
      const { cleanTodoTableDb } = await makeTestDrizzleTodoRepository();
      await cleanTodoTableDb();
   });

   test("Should return error if ID is invalid", async () => {
      const deleteTodoUsecaseReturn = await deleteTodoUsecase("");

      expect(deleteTodoUsecaseReturn).toStrictEqual({
         success: false,
         errors: ["ID inválido"],
      });
   });

   test("Should return success if TODO exists in database", async () => {
      const { insertTodoDb, todos } = await makeTestDrizzleTodoRepository();
      await insertTodoDb().values(todos);

      const deleteTodoUsecaseReturn = await deleteTodoUsecase(todos[0].id);

      expect(deleteTodoUsecaseReturn).toStrictEqual({
         success: true,
         todo: todos[0],
      });
   });

   test("Should return error if TODO not exists in database", async () => {
      const deleteTodoUsecaseReturn =
         await deleteTodoUsecase("this-id-not-exist");

      expect(deleteTodoUsecaseReturn).toStrictEqual({
         success: false,
         errors: ["Todo não existe"],
      });
   });
});
