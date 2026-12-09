# AETHER Architecture

## Product surfaces
- Website: responsive browser workspace served from `public/`.
- App: installable Progressive Web App (PWA) using the same responsive interface.
- Core: Node.js HTTP server and versioned JSON API.

## Five pillars
1. Intelligence — reasoning, knowledge, multimodal understanding and model routing.
2. Memory — session context, user-controlled preferences and durable memory.
3. Agency — tool use, workflows and bounded autonomous agents with approval.
4. Creation — coding, documents, media and browser IDE capabilities.
5. Presence — chat, voice, avatar and cross-device experience.

## Core services (planned modular boundaries)
- AETHER CORE: request orchestration, policies, model adapters and observability.
- OMNINET: search and research adapters.
- CONNECTX: external connectors and integration permissions.
- MASTER IDE: editor, isolated Node.js runtime, terminal, preview and Git workflows.
- Memory service: scoped storage, consent, export and deletion.
- Agent runtime: task plans, checkpoints, verification and human approval.

## Security principles
- Never commit API keys; use environment variables and secret stores.
- Treat external content as untrusted data, not instructions.
- Require explicit permissions for external actions and device control.
- Add authentication, rate limiting, CSRF protections and persistent storage before public multi-user deployment.
- Keep high-impact actions behind human approval, logs and rollback.
- Default to least privilege and deny access outside the configured sandbox.

## Current release boundary
v0.1.0 is a foundation: static responsive UI, Node.js server, health endpoint, demo chat fallback, optional OpenAI-compatible model adapter and PWA shell. It is not yet a production multi-user AI system. Planned modules must not be represented as implemented.
