# Changelog

## 1.13.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

## 1.12.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

## 1.11.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

## 1.10.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

## 1.9.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

## 1.8.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

## 1.7.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

### Fixed
- `POST /api/dictionary/check` now receives the DB session, so dictionary misses are actually recorded instead of silently dropped
- Miss deduplication verified: repeated checks increment `request_count` on one pending row
- Unified Python imports on `backend.app.*`; the mixed `app.*`/`backend.app.*` roots made `app.models.job` load twice and aborted test collection with `Table 'jobs' is already defined`
- Corrected `uvicorn` target to `backend.app.main:app` in `backend/Dockerfile` and README
- Corrected README backend test command (run from repo root with `PYTHONPATH=.`)

### Added
- Regression test `test_dictionary_check_miss_is_recorded_and_deduplicated` in `backend/tests/test_search.py`

## 1.6.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

## 1.5.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

## 1.4.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

## 1.3.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

## 1.2.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

## 1.1.0 — work-in-progress checkpoint

### Fixed
- Fixed `datetime.utcnow()` deprecation warnings in SQLAlchemy model defaults and API code
- Updated to use timezone-aware `datetime.now(timezone.utc)` with lambda callables
- All backend tests pass without deprecation warnings

## 1.0.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-10-23

### Added
- FastAPI backend with SQLite persistence
- Semantic job search using sentence-transformers (all-MiniLM-L6-v2)
- Search API with filters (location, seniority, employment type) and pagination
- Dictionary coverage checker for skills, roles, industries (canonical/alias/miss)
- Dictionary submission endpoint with deduplication counter
- React + TypeScript + Vite frontend
- Search page with query input, filters, URL-synced state
- JobCard component with match score, skills, salary, expandable explanation
- Dictionary coverage panel in UI
- Unit tests for semantic search, dictionary service, and API endpoints
- Frontend component tests for JobCard
- Seed script with 8 sample jobs and precomputed embeddings
- Dockerfiles and docker-compose for full-stack deployment
- README with architecture diagram, API reference, AI/ML evaluation
- MIT license

### AI/ML
- Semantic similarity ranking using cosine similarity on normalized embeddings
- Match score thresholds: high (≥0.7), medium (≥0.4), low (<0.4)
- Human-readable match explanations generated from job metadata

### Security
- CORS configured for local development only
- No authentication (demo mode)
- SQLite file-based storage
- No rate limiting

