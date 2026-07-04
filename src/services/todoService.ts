import { generateId } from "../lib/id.js";
import {
  addTodo,
  getAllTodos,
  markDone,
  type Todo,
} from "../store/todoStore.js";

/**
 * Todo business logic: id generation and validation live here so the route
 * handlers stay thin and the store stays dumb. Routes call into this tier
 * rather than reaching the store directly.
 */
export function createTodo(title: string): Todo {
  const todo: Todo = { id: generateId(), title, done: false };
  addTodo(todo);
  return todo;
}

export function listTodos(): Todo[] {
  return getAllTodos();
}

export function completeTodo(id: string): Todo | undefined {
  return markDone(id);
}
