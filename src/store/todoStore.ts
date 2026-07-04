/**
 * In-memory persistence for todos: a process-lifetime `Map` keyed by id. There
 * is no disk persistence, so a restart starts empty.
 */
export interface Todo {
  id: string;
  title: string;
  done: boolean;
}

const todos = new Map<string, Todo>();

export function addTodo(todo: Todo): void {
  todos.set(todo.id, todo);
}

export function getAllTodos(): Todo[] {
  return [...todos.values()];
}
