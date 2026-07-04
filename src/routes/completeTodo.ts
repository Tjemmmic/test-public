import type { IncomingMessage, ServerResponse } from "node:http";
import { requireApiKey } from "../auth/apiKey.js";
import { completeTodo } from "../services/todoService.js";

/**
 * POST /todos/:id/complete — mark an existing todo done. Authenticates the
 * caller, then delegates to the todo service; 404 when the id is unknown. Like
 * the other routes it never touches the store directly.
 */
export function handleCompleteTodo(
  req: IncomingMessage,
  res: ServerResponse,
  id: string,
): void {
  if (!requireApiKey(req, res)) return;

  const todo = completeTodo(id);
  if (!todo) {
    res.writeHead(404, { "content-type": "application/json" });
    res.end(JSON.stringify({ error: "not_found" }));
    return;
  }

  res.writeHead(200, { "content-type": "application/json" });
  res.end(JSON.stringify(todo));
}
