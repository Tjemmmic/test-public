import type { IncomingMessage, ServerResponse } from "node:http";
import { requireApiKey } from "../auth/apiKey.js";
import { allowRequest } from "../lib/rateLimit.js";
import { createTodo } from "../services/todoService.js";

interface CreateBody {
  title?: unknown;
}

/**
 * POST /todos — create a todo from `{ title }`. Authenticates the caller, parses
 * the body, and delegates to the todo service; it never touches the store.
 */
export async function handleCreateTodo(
  req: IncomingMessage,
  res: ServerResponse,
): Promise<void> {
  if (!requireApiKey(req, res)) return;

  const rateKey =
    (typeof req.headers["x-api-key"] === "string"
      ? req.headers["x-api-key"]
      : undefined) ??
    req.socket.remoteAddress ??
    "anonymous";
  if (!allowRequest(rateKey)) {
    res.writeHead(429, { "content-type": "application/json" });
    res.end(JSON.stringify({ error: "rate_limited" }));
    return;
  }

  const body = await readJson(req);
  const title = (body as CreateBody).title;
  if (typeof title !== "string" || title.trim().length === 0) {
    res.writeHead(400, { "content-type": "application/json" });
    res.end(JSON.stringify({ error: "title_required" }));
    return;
  }

  const todo = createTodo(title.trim());
  res.writeHead(201, { "content-type": "application/json" });
  res.end(JSON.stringify(todo));
}

async function readJson(req: IncomingMessage): Promise<unknown> {
  const chunks: Buffer[] = [];
  for await (const chunk of req) chunks.push(chunk as Buffer);
  const raw = Buffer.concat(chunks).toString("utf8");
  if (raw.length === 0) return {};
  try {
    return JSON.parse(raw);
  } catch {
    return {};
  }
}
