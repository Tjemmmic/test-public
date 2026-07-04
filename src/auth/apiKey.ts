import type { IncomingMessage, ServerResponse } from "node:http";

/**
 * Require a valid `x-api-key` header when `API_KEY` is configured. Returns true
 * when the request may proceed; when it must be rejected it writes a 401 and
 * returns false. If `API_KEY` is unset the check is disabled (open service).
 */
export function requireApiKey(
  req: IncomingMessage,
  res: ServerResponse,
): boolean {
  const expected = process.env.API_KEY;
  if (!expected) return true;

  const provided = req.headers["x-api-key"];
  if (provided === expected) return true;

  res.writeHead(401, { "content-type": "application/json" });
  res.end(JSON.stringify({ error: "unauthorized" }));
  return false;
}
