import * as sanitizeStrModule from "@/utils/sanitize-str";
import type { InvalidTodo, ValidTodo } from "../schemas/todo.contract";
import * as validateTodoDescriptionModule from "../schemas/validate-todo-description";
import { makeValidatedTodo } from "./make-validated-todo";

describe("makeValidatedTodo (unit)", () => {
   test("Should call the sanitizeStr function with the correct value", () => {
      // Arrange
      const description = "abcd";
      const sanitizeStrSpy = vi.spyOn(sanitizeStrModule, "sanitizeStr");

      // Act
      makeValidatedTodo(description);

      // Assert
      expect(sanitizeStrSpy).toHaveBeenCalledExactlyOnceWith(description);
      expect(sanitizeStrSpy).toHaveBeenCalledTimes(1);
      expect(sanitizeStrSpy).toHaveBeenCalledWith(description);
   });
   test("Should call the validateTodoDescription with the sanitizeStr return", () => {
      // Arrange
      const description = "successTest";
      const sanitizeStrSpy = vi.spyOn(sanitizeStrModule, "sanitizeStr");
      // .mockReturnValue("failedTest");
      const validateTodoDescriptionSpy = vi.spyOn(
         validateTodoDescriptionModule,
         "validateTodoDescription",
      );

      // Act
      const result = makeValidatedTodo(description) as ValidTodo;
      // console.log(result);

      // Assert
      expect(sanitizeStrSpy).toHaveBeenCalledExactlyOnceWith(description);
      expect(sanitizeStrSpy).toHaveBeenCalledTimes(1);
      expect(sanitizeStrSpy).toHaveBeenCalledWith(description);

      expect(validateTodoDescriptionSpy).toHaveBeenCalledExactlyOnceWith(
         description,
      );
      expect(validateTodoDescriptionSpy).toHaveBeenCalledTimes(1);
      expect(validateTodoDescriptionSpy).toHaveBeenCalledWith(description);

      expect(result.success).toBe(true);

      expect(result.todo).toStrictEqual(
         expect.objectContaining({
            id: expect.any(String),
            description,
            createdAt: expect.any(String),
         }),
      );
   });
   test("Should call the makeNewTodo if validateTodoDescription return success", () => {
      // Arrange
      const description = "successTest";

      // Act
      const result = makeValidatedTodo(description) as ValidTodo;

      // Assert
      expect(result.success).toBe(true);
   });
   test("Should return validateTodoDescription.errors if the validation failed", () => {
      // Arrange
      const description = "successTest";
      const validateTodoDescriptionSpy = vi.spyOn(
         validateTodoDescriptionModule,
         "validateTodoDescription",
      );
      validateTodoDescriptionSpy.mockReturnValue({
         errors: ["some error 1", "some error 2"],
         success: false,
      });

      // Act
      const result = makeValidatedTodo(description) as InvalidTodo;
      // console.log(result)

      // Assert
      expect(result.success).toBe(false);
      expect(result).toStrictEqual({
         errors: ["some error 1", "some error 2"],
         success: false,
      });
   });
});
