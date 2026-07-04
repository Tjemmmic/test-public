import { loadTodos, saveTodos } from "./persistence.js";

/**
 * Todo store: a `Map` keyed by id, hydrated from disk on load and mirrored back
 * to `data/todos.json` on every write, so todos survive process restarts.
 */
export interface Todo {
  id: string;
  title: string;
  done: boolean;
}

const todos = new Map<string, Todo>(loadTodos().map((t) => [t.id, t]));

function persist(): void {
  saveTodos([...todos.values()]);
}

export function addTodo(todo: Todo): void {
  todos.set(todo.id, todo);
  persist();
}

export function getAllTodos(): Todo[] {
  return [...todos.values()];
}

export function markDone(id: string): Todo | undefined {
  const todo = todos.get(id);
  if (!todo) return undefined;
  todo.done = true;
  persist();
  return todo;
}
