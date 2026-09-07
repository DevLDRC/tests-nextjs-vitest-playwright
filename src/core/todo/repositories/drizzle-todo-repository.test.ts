import {
   insertTestTodos,
   makeTestDrizzleTodoRepository,
} from "@/core/__tests__/utils/make-test-drizzle-todo-repository";

describe("DrizzleTodoRepository (integration)", () => {
   beforeEach(async () => {
      const { cleanTodoTableDb } = await makeTestDrizzleTodoRepository();
      await cleanTodoTableDb();
   });

   afterAll(async () => {
      const { cleanTodoTableDb } = await makeTestDrizzleTodoRepository();
      await cleanTodoTableDb();
   });

   describe("findAll", () => {
      test("should return a empty array if the table is clean", async () => {
         const { repository } = await makeTestDrizzleTodoRepository();

         const repositoryResult = await repository.findAll();
         expect(repositoryResult).toStrictEqual([]);
         expect(repositoryResult).toHaveLength(0);
      });

      test("should return all TODOs in descresent order", async () => {
         const { repository } = await makeTestDrizzleTodoRepository();
         await insertTestTodos();

         const repositoryResult = await repository.findAll();
         // console.log(repositoryResult);

         expect(repositoryResult[0].createdAt).toBe("date 4");
         expect(repositoryResult[1].createdAt).toBe("date 3");
         expect(repositoryResult[2].createdAt).toBe("date 2");
         expect(repositoryResult[3].createdAt).toBe("date 1");
         expect(repositoryResult[4].createdAt).toBe("date 0");
      });
   });

   describe("create", () => {
      test("Create a TODO if the datas are validated", async () => {
         const { repository, todos } = await makeTestDrizzleTodoRepository();

         const repositoryResult = await repository.create(todos[0]);

         expect(repositoryResult).toStrictEqual({
            success: true,
            todo: todos[0],
         });
      });

      test("Failed if have a description equals in the table", async () => {
         const { repository, todos } = await makeTestDrizzleTodoRepository();

         await repository.create(todos[0]);

         const anotherTodo = {
            id: todos[0].id,
            description: todos[0].description,
            createdAt: "any createdAt",
         };

         const repositoryResult = await repository.create(anotherTodo);

         expect(repositoryResult).toStrictEqual({
            success: false,
            errors: ["Ja existe um ID ou Descrição registrados"],
         });
      });

      test("Failed if have a ID equals in table", async () => {
         const { repository, todos } = await makeTestDrizzleTodoRepository();

         await repository.create(todos[0]);

         const anotherTodo = {
            id: todos[0].id,
            description: todos[0].description,
            createdAt: "any createdAt",
         };

         const repositoryResult = await repository.create(anotherTodo);

         expect(repositoryResult).toStrictEqual({
            success: false,
            errors: ["Ja existe um ID ou Descrição registrados"],
         });
      });
   });

   describe("remove", () => {
      test("Erase a TODO if exist", async () => {
         const { repository, todos } = await makeTestDrizzleTodoRepository();
         await insertTestTodos();

         const todoToDelete = todos[0];

         const repositoryResult = await repository.remove(todoToDelete.id);

         expect(repositoryResult).toStrictEqual({
            success: true,
            todo: todoToDelete,
         });
      });

      test("Failed in try to erase if the TODO not exist", async () => {
         const { repository } = await makeTestDrizzleTodoRepository();

         const repositoryResult = await repository.remove("any id");

         expect(repositoryResult).toStrictEqual({
            success: false,
            errors: ["Todo não existe"]
         });
      });
   });
});
