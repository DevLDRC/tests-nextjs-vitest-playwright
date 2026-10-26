"use client";

import { CirclePlusIcon } from "lucide-react";
import { useRef, useState, useTransition } from "react";
import type { CreateTodoAction } from "@/core/todo/actions/todo.action.types";
import { sanitizeStr } from "@/utils/sanitize-str";
import { Button } from "../Button";
import { InputText } from "../InputText";

export type TodoFormProps = {
   action: CreateTodoAction;
};

export function TodoForm({ action }: TodoFormProps) {
   const [isPending, startTransition] = useTransition();
   const [inputError, setInputError] = useState("");
   const ref = useRef<HTMLInputElement>(null);

   function handleCreateTodo(e: React.SubmitEvent<HTMLFormElement>) {
      e.preventDefault();

      const input = ref.current;

      if (!input) return;

      const description = sanitizeStr(input.value);

      startTransition(async () => {
         const result = await action(description);

         if (!result.success) {
            setInputError(result.errors[0]);
            return;
         }

         input.value = "";
         setInputError("");

         // console.log(result);
      });
   }

   return (
      <form onSubmit={handleCreateTodo} className="flex flex-col flex-1 gap-4">
         <InputText
            name="Description"
            labelText="Task"
            placeholder="Type your task"
            disabled={isPending}
            errorMessage={inputError}
            ref={ref}
         />

         <Button type="submit" disabled={isPending}>
            <CirclePlusIcon />
            {isPending && <p>Creating task...</p>}
            {!isPending && <p>Create task</p>}
         </Button>
      </form>
   );
}
