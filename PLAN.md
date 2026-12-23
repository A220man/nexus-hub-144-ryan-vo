# Product development plan

Each round completes one feature or repair. Future items are planned, not implemented claims.

## Current round

core-search

## Roadmap

### core-search — Core job search with AI-powered semantic matching

Status: done

Acceptance:
- Backend serves /api/search endpoint accepting query, location, filters
- Frontend search page renders results with pagination
- Semantic matching uses sentence-transformers for query-job embedding similarity
- Results include AI match score and explanation

Implementation: `backend/app/main.py`, `backend/app/api/search.py`, `backend/app/services/semantic_search.py`, `backend/app/models/job.py`, `frontend/src/pages/Search.tsx`, `frontend/src/components/JobCard.tsx`, `frontend/src/api/client.ts`

Tests: `backend/tests/test_search.py`, `frontend/src/components/__tests__/JobCard.test.tsx`

### dictionary-coverage — Dictionary coverage checker for skills/roles/industries

Status: done

Acceptance:
- Public /dictionary page with search input
- Three result types: canonical hit, alias hit, miss
- Misses recorded with deduplication counter for admin review

Implementation: `backend/app/services/semantic_search.py - DictionaryService.check_coverage() with miss recording and deduplication`

Tests: `backend/tests/test_search.py - TestDictionaryService tests for canonical, alias, miss`, `backend/tests/test_search.py - test_dictionary_check_miss_is_recorded_and_deduplicated`

### profile-redesign — Redesigned candidate profile page (single-page, autosave)

Status: in_progress

Acceptance:
- Single scrolling page replaces 8 tabs
- Unified autosave across all sections
- Profile completeness indicator at top

Implementation: `frontend/src/pages/Profile.tsx - Single scrolling page with 8 sections, autosave API call, completeness indicator`

Tests: `frontend/src/components/__tests__/Profile.test.tsx - Test autosave API call and completeness indicator`

### anonymous-tracking — Anonymous application process sharing with k-anonymity

Status: planned

Acceptance:
- Opt-in per-job sharing toggle
- Aggregates shown only when k>=5
- Stage timing and outcome distributions displayed

