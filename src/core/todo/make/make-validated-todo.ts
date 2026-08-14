import { sanitizeStr } from "@/utils/sanitize-str";
import type { Todo } from "../schemas/todo.contract";
import { makeNewTodo } from "./make-new-todo";
import { validateTodoDescription } from "./validate-todo-description";

export type ValidTodo = {
   success: true;
   data: Todo;
};

export type InvalidTodo = {
   success: false;
   errors: string[];
};

type makeValidatedTodoRes = ValidTodo | InvalidTodo;

export function makeValidatedTodo(description: string): makeValidatedTodoRes {
   const cleanDescription = sanitizeStr(description);
   const validatedDescription = validateTodoDescription(cleanDescription);

   if (validatedDescription.success) {
      return {
         success: true,
         data: makeNewTodo(cleanDescription),
      };
   }

   return {
      success: false,
      errors: validatedDescription.errors,
   };
}
