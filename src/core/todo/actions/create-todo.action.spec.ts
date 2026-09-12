import { revalidatePath } from "next/cache";
import type { InvalidTodo, ValidTodo } from "../schemas/todo.contract";
import * as createTodoUsecaseMod from "../usecases/create-todo-usecase";
import { createTodoAction } from "./create-todo.action";

vi.mock("next/cache", () => {
   return {
      revalidatePath: vi.fn(),
   };
});

describe("createTodoAction (unit)", () => {
   test("should call createTodoUsecase with correct values", async () => {
      const { createTodoUsecaseSpy } = makeMocks();

      const description = "Usecase should be called with this";

      await createTodoAction(description);

      expect(createTodoUsecaseSpy).toHaveBeenCalledExactlyOnceWith(description);
   });
   test("should call revalidatePath if usecase return success", async () => {
      const { revalidatePathMocked } = makeMocks();

      const description = "Usecase should be called with this";

      await createTodoAction(description);

      expect(revalidatePathMocked).toHaveBeenCalledExactlyOnceWith("/");
   });
   test("should return same value of usecase in success response", async () => {
      const { successResult } = makeMocks();

      const description = "Usecase should be called with this";

      const createTodoActionResponse = await createTodoAction(description);

      expect(createTodoActionResponse).toStrictEqual(successResult);
   });
   test("should return same value of usecase in error response", async () => {
      const { createTodoUsecaseSpy, errorResult } = makeMocks();

      const description = "Usecase should be called with this";

      createTodoUsecaseSpy.mockResolvedValue(errorResult)

      const createTodoActionResponse = await createTodoAction(description);

      expect(createTodoActionResponse).toStrictEqual(errorResult);
   });
});

function makeMocks() {
   const successResult = {
      success: true,
      todo: {
         id: "awdadadwwdaasdwwd",
         description: "description",
         createdAt: "createdAt",
      },
   } as ValidTodo;

   const errorResult = {
      success: false,
      errors: ["any", "error"],
   } as InvalidTodo;

   const createTodoUsecaseSpy = vi
      .spyOn(createTodoUsecaseMod, "createTodoUsecase")
      .mockResolvedValue(successResult);

   const revalidatePathMocked = vi.mocked(revalidatePath);

   return {
      successResult,
      errorResult,
      createTodoUsecaseSpy,
      revalidatePathMocked,
   };
}
