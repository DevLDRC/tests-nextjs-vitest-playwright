"use client";

import { useRef, useState, useTransition } from "react";
import type { CreateTodoAction } from "@/core/todo/actions/todo.action.types";

export type TodoFormProps = {
   action: CreateTodoAction;
};

export function TodoForm({ action }: TodoFormProps) {
   const [isPending, startTransition] = useTransition();
   const [inputError, setInputError] = useState("");
   const ref = useRef(null)

}
