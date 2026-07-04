# test-public

A tiny in-memory todo API, used as a fixture for exercising an
architecture-drift auditing workflow.

## Run

```bash
npm run dev      # start on http://localhost:3000 (Node 22+, no dependencies)
```

## Use

```bash
# list todos
curl localhost:3000/todos

# create one (requires x-api-key when API_KEY is set)
curl -X POST localhost:3000/todos -H 'x-api-key: dev' -d '{"title":"buy milk"}'
# → {"id":"a1b2c3d4","title":"buy milk","done":false}
```

Set `API_KEY` to require an `x-api-key` header on `POST /todos`. State is
in-memory and lost on restart.

See [ARCHITECTURE.md](./ARCHITECTURE.md) for the design map.
