import { makeTestTodoMocks } from "@/core/__tests__/utils/make-test-todo-mocks";
import { createTodoAction } from "./create-todo.action";

vi.mock("next/cache", () => {
   return {
      revalidatePath: vi.fn(),
   };
});

describe("createTodoAction (unit)", () => {
   test("should call createTodoUsecase with correct values", async () => {
      const { createTodoUsecaseSpy } = makeTestTodoMocks();

      const description = "Usecase should be called with this";

      await createTodoAction(description);

      expect(createTodoUsecaseSpy).toHaveBeenCalledExactlyOnceWith(description);
   });
   test("should call revalidatePath if usecase return success", async () => {
      const { revalidatePathMocked } = makeTestTodoMocks();

      const description = "Usecase should be called with this";

      await createTodoAction(description);

      expect(revalidatePathMocked).toHaveBeenCalledExactlyOnceWith("/");
   });
   test("should return same value of usecase in success response", async () => {
      const { successResult } = makeTestTodoMocks();

      const description = "Usecase should be called with this";

      const createTodoActionResponse = await createTodoAction(description);

      expect(createTodoActionResponse).toStrictEqual(successResult);
   });
   test("should return same value of usecase in error response", async () => {
      const { createTodoUsecaseSpy, errorResult } = makeTestTodoMocks();

      const description = "Usecase should be called with this";

      createTodoUsecaseSpy.mockResolvedValue(errorResult);

      const createTodoActionResponse = await createTodoAction(description);

      expect(createTodoActionResponse).toStrictEqual(errorResult);
   });
});
