import { render, screen, within } from "@testing-library/react";
import {
   insertTestTodos,
   makeTestDrizzleTodoRepository,
} from "@/core/__tests__/utils/make-test-drizzle-todo-repository";
import { TodoConteiner } from ".";

describe("<TodoConteiner /> (integration)", () => {
   beforeEach(async () => {
      const { cleanTodoTableDb } = await makeTestDrizzleTodoRepository();
      await cleanTodoTableDb();
      await insertTestTodos();
   });

   afterAll(async () => {
      const { cleanTodoTableDb } = await makeTestDrizzleTodoRepository();
      await cleanTodoTableDb();
   });

   test("Should render TodoList and TodoForm in browser", async () => {
      render(await TodoConteiner());

      const headingAccessibleName = "Lista de tarefas";
      const heading = screen.getByRole("heading", {
         name: headingAccessibleName,
      });

      const list = screen.getByRole("list", { name: headingAccessibleName });
      const listItems = within(list).getAllByRole("listitem");
      const input = screen.getByLabelText("Task");
      const btn = screen.getByRole("button", { name: "Create task" });

      expect(heading).toHaveTextContent(headingAccessibleName);
      expect(list).toHaveAttribute("aria-labelledby", heading.id);
      expect(listItems).toHaveLength(5);
      expect(input).toHaveAttribute("placeholder", "Type your task");
      expect(btn).toHaveAttribute("type", "submit");
   });
});
