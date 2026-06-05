
Gargled - Simple Quote API

This folder contains a tiny Cloudflare Worker that serves a minimal Quote API.

- `index.js` — Implements endpoints:
	- `GET /` → welcome message
	- `GET /quote` → returns a random quote as JSON
	- `GET /quotes` → returns all in-memory quotes
	- `POST /quotes` → add a quote (JSON body: `{ "quote": "..." }`)

Notes:
- Data is stored in-memory and is ephemeral (lost between worker instances/restarts).
- Use `wrangler dev` to run locally and `wrangler publish` to deploy.

Example local run:

```bash
wrangler dev
curl http://127.0.0.1:8787/quote
```

