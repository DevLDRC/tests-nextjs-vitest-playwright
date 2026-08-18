import { validateTodoDescription } from "./validate-todo-description";

describe("validateTodoDescription (unit)", () => {
   test("Should return errors when the description has less than 4 characters", () => {
      const description = "abc";
      expect(validateTodoDescription(description).errors).toStrictEqual([
         "Description needs been more 3 caracters",
      ]);
   });
   test("Should return success when the description has more than 3 characters", () => {
      const description = "abcd";
      expect(validateTodoDescription(description).success).toBe(true);
   });
});
