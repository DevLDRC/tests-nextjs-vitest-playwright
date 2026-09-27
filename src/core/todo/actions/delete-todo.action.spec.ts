import { makeTestTodoMocks } from "@/core/__tests__/utils/make-test-todo-mocks";
import { deleteTodoAction } from "./delete-todo.action";

vi.mock("next/cache", () => {
   return {
      revalidatePath: vi.fn(),
   };
});

describe("deleteTodoAction (unit)", () => {
   test("should call deleteTodoUsecase with correct values", async () => {
      const { deleteTodoUsecaseSpy } = makeTestTodoMocks();

      const mockId = "any-id";

      await deleteTodoAction(mockId);

      expect(deleteTodoUsecaseSpy).toHaveBeenCalledExactlyOnceWith(mockId);
   });

   test("should call revalidatePath if usecase return success", async () => {
      const { revalidatePathMocked } = makeTestTodoMocks();

      const mockId = "any-id";

      await deleteTodoAction(mockId);

      expect(revalidatePathMocked).toHaveBeenCalledExactlyOnceWith("/");
   });

   test("should return same value of usecase in success response", async () => {
      const { successResult } = makeTestTodoMocks();

      const mockId = "any-id";

      const deleteTodoActionResponse = await deleteTodoAction(mockId);

      expect(deleteTodoActionResponse).toStrictEqual(successResult);
   });

   test("should return same value of usecase in error response", async () => {
      const { deleteTodoUsecaseSpy, errorResult } = makeTestTodoMocks();

      const mockId = "any-id";

      deleteTodoUsecaseSpy.mockResolvedValue(errorResult);

      const deleteTodoActionResponse = await deleteTodoAction(mockId);

      expect(deleteTodoActionResponse).toStrictEqual(errorResult);
   });
});
