import { revalidatePath } from "next/cache";
import { deleteTodoUsecase } from "../usecases/delete-todo-usecase";

export async function deleteTodoAction(id: string) {
   "use server";

   const deleteTodoActionResult = await deleteTodoUsecase(id);

   if (deleteTodoActionResult.success) {
      revalidatePath("/");
   }

   return deleteTodoActionResult;
}
