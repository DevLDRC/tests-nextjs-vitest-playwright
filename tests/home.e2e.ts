import { expect, type Page, test } from "@playwright/test";
import {
   insertTestTodos,
   makeTestDrizzleTodoRepository,
} from "@/core/__tests__/utils/make-test-drizzle-todo-repository";
import { devOnlyDelay } from "@/utils/dev-only-delay";

const HOME_URL = "/";
const HEADING = "Lista de tarefas";
const INPUT = "Task";
const BUTTON = "Create task";
const BUTTON_BUZY = "Creating task...";
const NEW_TODO_TEXT = "A new todo!";

const getHeading = (p: Page) => p.getByRole("heading", { name: HEADING });
const getInput = (p: Page) => p.getByRole("textbox", { name: INPUT });
const getButton = (p: Page) => p.getByRole("button", { name: BUTTON });
const getButtonBuzy = (p: Page) => p.getByRole("button", { name: BUTTON_BUZY });

const getAll = (p: Page) => ({
   heading: getHeading(p),
   input: getInput(p),
   button: getButton(p),
   buttonBuzy: getButtonBuzy(p),
});

test.beforeEach(async ({ page }) => {
   const { cleanTodoTableDb } = await makeTestDrizzleTodoRepository();
   await cleanTodoTableDb();

   await page.goto(HOME_URL);
});
test.afterAll(async () => {
   const { cleanTodoTableDb } = await makeTestDrizzleTodoRepository();
   await cleanTodoTableDb();
});

test.describe("<Home /> (e2e)", () => {
   test.describe("Rendering", () => {
      test("Should have the correct html title", async ({ page }) => {
         await page.goto(HOME_URL);
         await expect(page).toHaveTitle("Tests with playwright and vitest");
      });
      test("Should render header, input and button", async ({ page }) => {
         await expect(getHeading(page)).toBeVisible();
         await expect(getInput(page)).toBeVisible();
         await expect(getButton(page)).toBeVisible();
      });
   });

   test.describe("Create todo", () => {
      test("Should create a new todo", async ({ page }) => {
         const { button, input } = getAll(page);

         await input.fill(NEW_TODO_TEXT);
         await button.click();

         const createdTodo = page
            .getByRole("listitem")
            .filter({ hasText: NEW_TODO_TEXT });
         await expect(createdTodo).toBeVisible();
      });

      test("Should do trim of description value", async ({ page }) => {
         const { button, input } = getAll(page);

         await input.fill(`   ${NEW_TODO_TEXT}   `);
         await button.click();

         const createdTodo = page
            .getByRole("listitem")
            .filter({ hasText: NEW_TODO_TEXT });
         const createdTodoContent = await createdTodo.textContent();

         await expect(createdTodoContent).toBe(NEW_TODO_TEXT);
      });

      test("Should allow create more of one todo", async ({ page }) => {
         const { button, input } = getAll(page);

         for (let i = 1; i < 3; i++) {
            const textContentCurrent = `${NEW_TODO_TEXT} ${i}`;

            await input.fill(textContentCurrent);
            await button.click();
            await expect(input).toBeEmpty();

            const createdTodo = page
               .getByRole("listitem")
               .filter({ hasText: textContentCurrent });
            await expect(createdTodo).toBeVisible();
         }

         const createdTodos = page.getByRole("listitem");
         await expect(createdTodos).toHaveCount(2);
      });

      test("Should deactivate button while creating a new todo", async ({
         page,
      }) => {
         const { button, input, buttonBuzy } = getAll(page);

         await input.fill(NEW_TODO_TEXT);
         await button.click();

         await expect(buttonBuzy).toBeVisible();
         await expect(buttonBuzy).toBeDisabled();

         const createdTodo = page
            .getByRole("listitem")
            .filter({ hasText: NEW_TODO_TEXT });
         await expect(createdTodo).toBeVisible();

         await expect(button).toBeVisible();
         await expect(button).toBeEnabled();
      });

      test("Should deactivate input while creating a new todo", async ({
         page,
      }) => {
         const { button, input } = getAll(page);

         await input.fill(NEW_TODO_TEXT);
         await button.click();

         await expect(input).toBeDisabled();

         const createdTodo = page
            .getByRole("listitem")
            .filter({ hasText: NEW_TODO_TEXT });
         await expect(createdTodo).toBeVisible();

         await expect(input).toBeEnabled();
      });

      test("Should clean input after create a new todo", async ({ page }) => {
         const { button, input } = getAll(page);

         await input.fill(NEW_TODO_TEXT);
         await button.click();

         await expect(input).toBeEmpty();
      });
   });

   test.describe("Delete todo", () => {
      test("Should allow delete one todo", async ({ page }) => {
         const todos = await insertTestTodos();

         await page.reload();

         const todoToDelete = page
            .getByRole("listitem")
            .filter({ hasText: todos[1].description });

         await expect(todoToDelete).toBeVisible();

         const deleteButton = todoToDelete.getByRole("button");
         await deleteButton.click();

         await todoToDelete.waitFor({ state: "detached" });
         await expect(todoToDelete).not.toBeVisible();
      });

      test("Should allow delete all todos", async ({ page }) => {
         await insertTestTodos();
         await page.reload();

         while (true) {
            const todoToDelete = page.getByRole("listitem").first();
            const isTodoVisible = await todoToDelete
               .isVisible()
               .catch(() => false);
            if (!isTodoVisible) break;

            const textContentCurrentTodo = await todoToDelete.textContent();
            if (!textContentCurrentTodo) {
               throw Error("Todo not found to delete");
            }

            const deleteButton = todoToDelete.getByRole("button");
            await deleteButton.click();

            const todoDeleteConfirm = page
               .getByRole("listitem")
               .filter({ hasText: textContentCurrentTodo });
            await todoDeleteConfirm.waitFor({ state: "detached" });
            await expect(todoDeleteConfirm).not.toBeVisible();
         }
      });

      test("Should deactivate items from list while sending the action", async ({
         page,
      }) => {
         await insertTestTodos();
         await page.reload();

         const todoToDelete = page.getByRole("listitem").first();
         const textContentCurrentTodo = await todoToDelete.textContent();

         if (!textContentCurrentTodo) {
            throw new Error("Item text is empty");
         }

         const deleteButton = todoToDelete.getByRole("button");
         await deleteButton.click();

         const allDeleteButtons = await page
            .getByRole("button", { name: /^apagar:/i })
            .all();

         for (const btn of allDeleteButtons) {
            await expect(btn).toBeDisabled();
         }

         const todoDeletedConfirm = page
            .getByRole("listitem")
            .filter({ hasText: textContentCurrentTodo });
         await todoDeletedConfirm.waitFor({ state: "detached" });
         await expect(todoDeletedConfirm).not.toBeVisible();

         const allButtonsDeleteConfirm = await page
            .getByRole("button", { name: /^apagar:/i })
            .all();

         for (const btn of allButtonsDeleteConfirm) {
            await expect(btn).toBeEnabled();
         }
      });
   });

   test.describe("Erros", () => {
      test("Should show error if description has 3 or less characters", async ({
         page,
      }) => {
         const { input, button } = getAll(page);

         await input.fill("abc");
         await button.click();

         const errorText = "Description needs been more 3";
         const error = page.getByText(errorText);

         await error.waitFor({ state: "attached", timeout: 8000 });
         await expect(error).toBeVisible();
      });

      test("Should show error if a TODO already exists with the same description", async ({
         page,
      }) => {
         const { input, button } = getAll(page);

         await input.fill("eu já existo");
         await button.click();
         await input.fill("eu já existo");
         await button.click();

         const errorText = "Ja existe um ID ou Descrição";
         const error = page.getByText(errorText);

         await error.waitFor({ state: "attached", timeout: 8000 });
         await expect(error).toBeVisible();
      });

      test("Should remove the error from the screen when the user fixes the error", async ({
         page,
      }) => {
         const { input, button } = getAll(page);

         await input.fill("abc");
         await button.click();

         const errorText = "Description needs been more 3";
         const error = page.getByText(errorText);

         await error.waitFor({ state: "attached", timeout: 8000 });
         await expect(error).toBeVisible();

         await input.fill("Essa descrição é válida");
         await button.click();

         await error.waitFor({ state: "detached", timeout: 8000 });
         await expect(error).not.toBeVisible();
      });
   });
});

// "test:e2e:repeat:each:10": "dotenv -e .env.e2e -- playwright test --reporter null -g \"Should deactivate input while creating a new todo\" --repeat-each=10"
