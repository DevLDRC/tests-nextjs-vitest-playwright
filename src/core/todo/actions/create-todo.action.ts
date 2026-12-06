import { revalidatePath } from "next/cache";
import { devOnlyDelay } from "@/utils/dev-only-delay";
import { createTodoUsecase } from "../usecases/create-todo-usecase";

export async function createTodoAction(description: string) {
   "use server";

   await devOnlyDelay(400);

   const createResult = await createTodoUsecase(description);

   if (createResult.success) {
      revalidatePath("/");
   }

   return createResult;
}
