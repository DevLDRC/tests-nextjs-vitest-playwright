import { revalidatePath } from "next/cache";
import { deleteTodoUsecase } from "../usecases/delete-todo-usecase";

export async function deleteTodoAction(id: string) {
   const deleteTodoActionResult = await deleteTodoUsecase(id);

   if (deleteTodoActionResult.success) {
      revalidatePath("/");
   }

   return deleteTodoActionResult;
}
