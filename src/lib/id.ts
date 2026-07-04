import { randomUUID } from "node:crypto";

/**
 * Generate a short id: the first 8 hex characters of a random UUID. Not checked
 * for collisions — sufficient for an in-memory demo.
 */
export function generateId(): string {
  return randomUUID().replace(/-/g, "").slice(0, 8);
}
