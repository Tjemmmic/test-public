# Architecture

`test-public` is a small todo HTTP service, backed by an in-memory `Map` that is
persisted to disk. This document is the map of how the code is organized and how
a request flows through it.

## Tech stack

- **Runtime:** Node.js 22, TypeScript (ESM).
- **HTTP framework:** [Node built-in `node:http`](https://nodejs.org/api/http.html).
  The app creates a plain `http.Server` and dispatches requests manually by
  method and path.
- **Storage:** an in-memory `Map`, hydrated from `data/todos.json` on start and
  mirrored to that file on every write, so todos survive process restarts.

## Module map

The source tree is organized by layer:

| Path                       | Responsibility                                                   |
| -------------------------- | ---------------------------------------------------------------- |
| `src/index.ts`             | Process entry point — constructs and starts the server.          |
| `src/server.ts`            | The HTTP server and manual request dispatcher.                   |
| `src/auth/apiKey.ts`       | Optional API-key authentication (`x-api-key` header).            |
| `src/routes/`              | One HTTP handler per endpoint (`listTodos`, `createTodo`, `completeTodo`). |
| `src/services/todoService.ts` | Business logic layer — id generation, validation, calls the store. |
| `src/store/todoStore.ts`   | The in-memory `Map` store — reads and writes todos.              |
| `src/store/persistence.ts` | File-backed persistence — loads from and saves to a JSON file.   |
| `src/lib/`                 | Shared, dependency-free helpers (logging, id generation, rate limiting). |

## Request flow

Every request enters `src/server.ts`, which dispatches by method + path to the
appropriate route handler. Routes authenticate through `auth/apiKey.ts` when
needed, then delegate to `src/services/todoService.ts`. The service layer holds
business logic and calls the store; routes never touch the store directly.

```
GET  /todos                     →  routes/listTodos    →  services/todoService  →  store/todoStore
POST /todos                     →  routes/createTodo   →  services/todoService  →  store/todoStore
POST /todos/:id/complete        →  routes/completeTodo →  services/todoService  →  store/todoStore
```

The service tier encapsulates business rules so routes stay thin and the store
stays a dumb data holder.

## Ids

A todo id is an **8-character UUID fragment** (the first 8 hex characters of a
random UUID). Ids are not checked for collisions.

## Endpoints

- `GET /todos` — returns the list of todos as JSON.
- `POST /todos` — body `{ "title": "…" }`, returns the created `{ id, title, done }`.
- `POST /todos/:id/complete` — marks a todo as done, returns the updated
  `{ id, title, done }`, or 404 when the id does not exist.

`POST /todos` is subject to rate limiting (20 requests/minute per API key or IP
address). `POST /todos` and `POST /todos/:id/complete` require the
`x-api-key` header when the `API_KEY` environment variable is set; `GET /todos`
is always public.
