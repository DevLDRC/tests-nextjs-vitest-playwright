import { sanitizeStr } from "@/utils/sanitize-str";
import { todoRepository } from "../repositories/default.repository";

export async function deleteTodoUsecase(id: string) {
   const cleanId = sanitizeStr(id);

   if (!cleanId) {
      return {
         success: false,
         errors: ["ID inválido"],
      };
   }

   const deleteTodoResult = await todoRepository.remove(id);

   return deleteTodoResult;
}
