import type { Todo, ValidatedTodoDto } from "../schemas/todo.contract";

export interface FindAllTodoRepository {
   findAll(): Promise<Todo[]>;
}

export interface CreateTodoRepository {
   create(newTodoDatas: Todo): Promise<ValidatedTodoDto>;
}

export interface RemoveTodoRepository {
   remove(todoId: string): Promise<ValidatedTodoDto>;
}

export interface TodoRepository
   extends FindAllTodoRepository,
      CreateTodoRepository,
      RemoveTodoRepository {}
