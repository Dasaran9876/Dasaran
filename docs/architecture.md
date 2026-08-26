# NEXUS INTELLIGENCE Architecture

## Recommended stack
- **Frontend:** React, Vite, TypeScript, CSS modules/global design tokens. It gives a fast private desktop-first command-center UI while remaining easy to deploy.
- **Backend:** Node.js, Express, TypeScript, Zod. API contracts and validation stay strongly typed from request intake through report output.
- **Persistence target:** PostgreSQL with JSONB for evidence payloads, normalized tables for entities and provenance, and indexed relationship tables. The first implementation includes an in-memory repository matching this model for local development.
- **Background work target:** queue-backed research jobs with isolated adapters. The local implementation runs the orchestrator asynchronously in-process and exposes job status polling.
- **Reliability:** request IDs, structured logs, rate-limit hooks, source-level timeouts, adapter status recording, partial-result reports, and health endpoints.

## High-level architecture
Frontend command center → API layer → job service → research orchestrator → classifier/normalizer/transliterator/query planner → source adapter registry → parallel adapters → normalization/deduplication/entity resolution → confidence/evidence engine → report generator → saved case/report store → frontend live console.

## Folder structure
- `src/shared`: typed contracts, schemas, confidence labels, tool metadata.
- `src/server`: API, repositories, job service, health, logging.
- `src/server/research`: pipeline, adapters, normalization, report generation.
- `src/client`: React application, page shells, research console, report panels.
- `docs`: architecture, database, and operational notes.
- `src/tests`: unit coverage for detection, transliteration, orchestration, and report safety.

## Database design
Core tables for production PostgreSQL:
- `users(id, email, password_hash, role, created_at, last_login_at)`
- `cases(id, owner_id, title, status, created_at, updated_at)`
- `case_notes(id, case_id, body, created_at)`
- `searches(id, case_id, mode, normalized_input, created_by, created_at)`
- `search_inputs(id, search_id, input_type, label, raw_value, normalized_value)`
- `research_jobs(id, search_id, status, phase, progress_json, started_at, completed_at, error)`
- `sources(id, key, name, category, auth_required, enabled, rate_limit_json)`
- `source_results(id, job_id, source_id, query, status, url, title, raw_payload_json, discovered_at)`
- `entities(id, case_id, entity_type, display_name, summary_json, confidence)`
- `entity_identifiers(id, entity_id, kind, value, normalized_value, evidence_id)`
- `entity_relationships(id, from_entity_id, to_entity_id, relation_type, confidence, explanation)`
- `evidence(id, source_result_id, claim, quote, url, source_type, directly_supports_claim, confidence, discovered_at)`
- `confidence_assessments(id, subject_type, subject_id, label, rationale_json, created_at)`
- `reports(id, search_id, job_id, markdown, report_json, created_at)`
- `saved_findings(id, case_id, evidence_id, note, created_at)`
- `system_logs(id, request_id, actor_id, action, metadata_json, created_at)`

## Search/research pipeline
1. Validate and persist input.
2. Classify identifiers: email, phone, VIN, URL/social URL, username, person/name, vehicle clues, image reference.
3. Normalize names, usernames, URLs, phones, domains, and vehicle identifiers.
4. Generate transliteration and spelling candidates as search candidates, never confirmed identities.
5. Build transparent query plans per input type and source capability.
6. Execute available source adapters in parallel with per-source error isolation.
7. Normalize source results and remove duplicate URLs/identifiers.
8. Resolve entities by conservative evidence-backed matching.
9. Detect conflicts and keep possible matches separate.
10. Generate confidence labels from support count, identifier strength, source quality, conflicts, and recency.
11. Produce a unified report with facts, inferences, unknowns, source statuses, and failed/unconfigured connectors.

## Source adapter architecture
Each adapter exposes `key`, `name`, `category`, `supportedInputTypes`, `auth`, `availability`, `buildQueries()`, and `execute()`. Adapters return source statuses and evidence-bearing results only when actual data was retrieved. Missing credentials or disabled lawful APIs return `connector_not_configured`.

## Frontend page structure
- Dashboard with universal search, mode cards, tool library, saved cases, source manager, graphs, and reports.
- Deep Search page with auto-detect console and generated query transparency.
- Person Search, Vehicle Search, Username Scanner, Social Profile Intelligence, and Image Intelligence forms.
- Case workspace with notes, saved findings, report export, comparison, timeline, and graph.
- Report view with profile cards, matches, associations, timeline, graph, conflicts, unconfirmed findings, evidence, and AI summary boundaries.

## Implementation plan
1. Establish typed contracts and validation schemas.
2. Build research pipeline, adapter registry, source statuses, and no-fabrication report generator.
3. Add API routes for health, tools, cases, research jobs, status, and reports.
4. Create premium React interface and research console.
5. Add tests for classifier, variants, connector status handling, and report generation.
6. Add real source connectors behind environment configuration without changing core orchestration.
