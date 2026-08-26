# NEXUS INTELLIGENCE

Private, evidence-driven public-information research platform foundation.

## Stack
- React + Vite frontend for a fast cinematic intelligence-lab interface.
- Express API with Zod validation, request IDs, Helmet, structured logging, and clear health checks.
- TypeScript shared contracts across frontend, API, source adapters, research jobs, and report rendering.
- In-memory development repository that mirrors the documented relational schema and can be replaced by PostgreSQL/Prisma.

## Run
```bash
npm install
npm run dev
npm run server
npm test
```

## Safety principle
The app does not fabricate OSINT results. Unconfigured connectors report `connector_not_configured`, unavailable sources report `source_unavailable`, and reports clearly separate evidence, inferences, unknowns, and conflicts.
