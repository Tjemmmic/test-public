# Architecture

`test-public` is a small in-memory todo HTTP service. This document is the map
of how the code is organized and how a request flows through it.

## Tech stack

- **Runtime:** Node.js 22, TypeScript (ESM).
- **HTTP framework:** [Express](https://expressjs.com/). The app is an Express
  application with one route per endpoint.
- **Storage:** an in-memory `Map`, rebuilt on every process start. Nothing is
  written to disk, so restarts lose all todos.

## Module map

The source tree is organized by layer:

| Path                    | Responsibility                                             |
| ----------------------- | ---------------------------------------------------------- |
| `src/index.ts`          | Process entry point — constructs and starts the server.    |
| `src/server.ts`         | The Express application and route registration.            |
| `src/routes/`           | One HTTP handler per endpoint (`listTodos`, `createTodo`). |
| `src/db/todoStore.ts`   | The persistence layer — reads and writes the todo map.     |
| `src/cache/lru.ts`      | An in-memory LRU cache in front of the store for hot list reads. |
| `src/lib/`              | Shared, dependency-free helpers (logging, id generation).  |

## Request flow

There are two endpoints, and both talk to the persistence layer directly — the
route handlers read from and write to `todoStore` themselves, keeping the call
graph flat:

```
GET  /todos   →  routes/listTodos   →  db/todoStore   (read)
POST /todos   →  routes/createTodo  →  db/todoStore   (write)
```

There is no service tier; request handling does not route through one.

## Ids

A todo id is an **8-character UUID fragment** (the first 8 hex characters of a
random UUID). Ids are not checked for collisions.

## Endpoints

- `GET /todos` — returns the list of todos as JSON.
- `POST /todos` — body `{ "title": "…" }`, returns the created `{ id, title, done }`.

All endpoints are public; the service performs no authentication.
