import { revalidatePath } from "next/cache";
import { devOnlyDelay } from "@/utils/dev-only-delay";
import { deleteTodoUsecase } from "../usecases/delete-todo-usecase";

export async function deleteTodoAction(id: string) {
   "use server";

   await devOnlyDelay(800);

   const deleteTodoActionResult = await deleteTodoUsecase(id);

   if (deleteTodoActionResult.success) {
      revalidatePath("/");
   }

   return deleteTodoActionResult;
}
