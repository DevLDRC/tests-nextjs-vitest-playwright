import { makeValidatedTodo } from "../make/make-validated-todo";
import { todoRepository } from "../repositories/default.repository";

export async function createTodoUsecase(description: string) {
   const validateResult = makeValidatedTodo(description);

   if (!validateResult.success) {
      return validateResult;
   }

   const insertInDatabaseResult = await todoRepository.create(
      validateResult.todo,
   );

   return insertInDatabaseResult;
}
