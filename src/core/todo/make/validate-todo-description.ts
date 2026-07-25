type validateTodoDescriptionRes = {
   success: boolean;
   errors: string[];
};

export function validateTodoDescription(
   description: string,
): validateTodoDescriptionRes {
   const errors = []

   // validations
   if (description.length <= 3) {
      errors.push("Description needs been more 3 caracters")
   }

   return {
      success: errors.length === 0,
      errors
   }
}
