# AETHER — Universal Intelligence

A modular AI workspace with a responsive website and installable Android-friendly Progressive Web App.

**Current release:** v0.1.0 foundation  
**Runtime:** Node.js 20+  
**Repository:** https://github.com/karanpandhare705876-del/universal-intelligence-1

## Run locally
```bash
npm start
```
Open http://localhost:3000.

For development with automatic restart:
```bash
npm run dev
```

Run checks:
```bash
npm run check
npm test
```

## Connect an AI model
Copy `.env.example` to `.env` and set:
- `AETHER_MODEL_URL`: OpenAI-compatible chat completions endpoint
- `AETHER_MODEL_API_KEY`: provider API key
- `AETHER_MODEL_NAME`: model name

Then restart the server. Without these values, the app uses an honest demo response so the interface can still be tested. Never commit `.env` or API keys.

## What's included
- Responsive website and installable PWA app shell
- Node.js API server with health check and chat endpoint
- Demo chat plus optional OpenAI-compatible provider adapter
- Roadmap, architecture and basic API smoke tests

See [Architecture](docs/ARCHITECTURE.md) and [Roadmap](docs/ROADMAP.md).

## Important
This is the first working foundation, not the complete universal-intelligence blueprint. Features marked Planned are not yet implemented. Before public multi-user deployment, add authentication, rate limiting, durable storage, monitoring and a security review.
