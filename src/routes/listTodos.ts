import type { IncomingMessage, ServerResponse } from "node:http";
import { listTodos } from "../services/todoService.js";

/**
 * GET /todos — return every todo as JSON. A thin adapter over the todo service;
 * it does not touch the store directly.
 */
export function handleListTodos(
  _req: IncomingMessage,
  res: ServerResponse,
): void {
  const todos = listTodos();
  res.writeHead(200, { "content-type": "application/json" });
  res.end(JSON.stringify(todos));
}
