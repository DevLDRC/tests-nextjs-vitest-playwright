import type {
   CreateTodoAction,
   DeleteTodoAction,
} from "@/core/todo/actions/todo.action.types";

export const todoActionStoryMock = {
   create: {
      success: (async () => {
         return {
            success: true,
            todo: { id: "id", description: "desc", createdAt: "data" },
         };
      }) as CreateTodoAction,
      error: (async () => {
         return {
            success: false,
            errors: ["falha ao criar todo"],
         };
      }) as CreateTodoAction,
   },
   delete: {
      success: (async () => {
         return {
            success: true,
            todo: { id: "id", description: "desc", createdAt: "data" },
         };
      }) as DeleteTodoAction,
      error: (async () => {
         return {
            success: false,
            errors: ["falha ao criar todo"],
         };
      }) as DeleteTodoAction,
      delayed: (async () => {
         await new Promise((r) => setTimeout(r, 2000));
         return {
            success: true,
            todo: { id: "id", description: "desc", createdAt: "data" },
         };
      }) as DeleteTodoAction,
   },
};
