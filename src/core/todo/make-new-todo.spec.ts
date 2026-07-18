import { makeNewTodo } from "./make-new-todo";

describe("makeNewTodo (unit)", () => {
   test("Creates a new valid todo", () => {
      // Arrange
      const expectedTodo = {
         id: expect.any(String),
         description: "Minha descrição valida!",
         createdAt: expect.any(String),
      };

      // Act
      const newTodo = makeNewTodo("Minha descrição valida!");

      // Assert

      //// checking description
      expect(newTodo.description).toBe(expectedTodo.description);

      //// checking object
      expect(newTodo).toStrictEqual(expectedTodo);
   });
});
