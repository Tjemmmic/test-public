import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import type { Todo } from "./todoStore.js";

/**
 * File-backed persistence for the todo store. Todos are mirrored to a JSON file
 * so they survive process restarts. Defaults to `data/todos.json`, overridable
 * with `TODOS_FILE`.
 */
const FILE = process.env.TODOS_FILE ?? "data/todos.json";

export function loadTodos(): Todo[] {
  if (!existsSync(FILE)) return [];
  try {
    const parsed: unknown = JSON.parse(readFileSync(FILE, "utf8"));
    return Array.isArray(parsed) ? (parsed as Todo[]) : [];
  } catch {
    return [];
  }
}

export function saveTodos(todos: Todo[]): void {
  mkdirSync(dirname(FILE), { recursive: true });
  writeFileSync(FILE, JSON.stringify(todos, null, 2), "utf8");
}
