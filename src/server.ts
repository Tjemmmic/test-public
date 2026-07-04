import { createServer as createHttpServer, type Server } from "node:http";
import { logger } from "./lib/logger.js";
import { handleCompleteTodo } from "./routes/completeTodo.js";
import { handleCreateTodo } from "./routes/createTodo.js";
import { handleListTodos } from "./routes/listTodos.js";

/**
 * Build the HTTP server and dispatch each method + path to its route handler.
 * The server is a thin dispatcher: it matches the request line and delegates;
 * all behavior lives in the route modules.
 */
export function createServer(): Server {
  return createHttpServer((req, res) => {
    logger.info(`${req.method} ${req.url}`);
    const url = req.url ?? "/";

    if (req.method === "GET" && url === "/todos") {
      handleListTodos(req, res);
      return;
    }
    if (req.method === "POST" && url === "/todos") {
      void handleCreateTodo(req, res);
      return;
    }
    const completeMatch = url.match(/^\/todos\/([^/]+)\/complete$/);
    if (req.method === "POST" && completeMatch) {
      handleCompleteTodo(req, res, completeMatch[1]);
      return;
    }

    res.writeHead(404, { "content-type": "application/json" });
    res.end(JSON.stringify({ error: "not_found" }));
  });
}
