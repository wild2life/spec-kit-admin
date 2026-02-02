# Tasks: Backend Service Integration

**Input**: Design documents from `/specs/003-backend-integration/` **Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Tests are not explicitly requested in the specification. Focus on manual verification and integration testing.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2)
- Include exact file paths in descriptions

## Path Conventions

- All code changes must be in `apps/web-antd/` directory only
- Environment files (`.env.development`, `.env.production`) are at project root
- No modifications to `packages/` or `internal/` directories allowed
- **IMPORTANT**: When updating `.env` files, preserve existing fields (e.g., `VITE_DEVTOOLS`)

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Verify project structure and existing configuration

- [x] T001 Verify existing Vite configuration structure in apps/web-antd/vite.config.mts
- [x] T002 Verify environment file structure (.env.development, .env.production) at project root
- [x] T003 [P] Verify existing proxy configuration in apps/web-antd/vite.config.mts
- [x] T004 [P] Verify existing environment variable loading mechanism

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T005 Verify backend service is accessible at https://edi.imotion.ai
- [x] T006 Verify mock service can be disabled via VITE_NITRO_MOCK environment variable
- [x] T007 Verify Vite proxy configuration supports external backend targets
- [x] T008 Verify API URL configuration mechanism (VITE_GLOB_API_URL) supports relative paths
- [x] T009 Verify environment variable loading works correctly for development and production

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Configure Backend Service Connection (Priority: P1) 🎯 MVP

**Goal**: Configure the application to connect to the real backend service at `https://edi.imotion.ai` and disable the mock service. This enables the application to work with production or staging backend services.

**Independent Test**: Configure the backend service URL, disable mock service, and verify that API requests are routed to the real backend service instead of the mock service. Can be tested by checking network requests in browser DevTools.

### Implementation for User Story 1

#### Environment Configuration

- [x] T010 [P] [US1] Read existing .env.development file at project root and preserve all existing fields (e.g., VITE_DEVTOOLS)
- [x] T011 [P] [US1] Add or update VITE_NITRO_MOCK=false in .env.development file at project root (preserve existing fields)
- [x] T012 [P] [US1] Add or update VITE_GLOB_API_URL=/api/v1 in .env.development file at project root (preserve existing fields, use relative path)
- [x] T013 [P] [US1] Read existing .env.production file at project root and preserve all existing fields
- [x] T014 [P] [US1] Add or update VITE_GLOB_API_URL=/api/v1 in .env.production file at project root (preserve existing fields, use relative path)

#### Vite Proxy Configuration

- [x] T015 [US1] Update proxy target in apps/web-antd/vite.config.mts from 'http://localhost:5320/api' to 'https://edi.imotion.ai'
- [x] T016 [US1] Remove rewrite function from proxy configuration in apps/web-antd/vite.config.mts to preserve /api/v1 prefix
- [x] T017 [US1] Verify changeOrigin: true is set in proxy configuration in apps/web-antd/vite.config.mts
- [x] T018 [US1] Verify ws: true is set in proxy configuration in apps/web-antd/vite.config.mts for WebSocket support

#### Verification

- [x] T019 [US1] Restart development server and verify mock service does not start
- [x] T020 [US1] Verify proxy configuration is applied correctly by checking Vite server logs
- [x] T021 [US1] Test that API requests route to /api/v1/endpoint (proxied to https://edi.imotion.ai/api/v1/endpoint) using browser DevTools Network tab

**Checkpoint**: At this point, User Story 1 should be fully functional - backend service is configured and mock service is disabled

---

## Phase 4: User Story 2 - Verify Backend Service Connectivity (Priority: P2)

**Goal**: Verify that the application successfully connects to and communicates with the real backend service. This ensures that the integration is working correctly before proceeding with further development or deployment.

**Independent Test**: Make API requests through the application and verify that responses come from the real backend service, not the mock service. Can be tested by performing user actions that trigger API calls and inspecting network responses.

### Verification for User Story 2

#### Connectivity Testing

- [x] T022 [US2] Test successful API request: trigger a login or data fetch action and verify response comes from real backend service
- [x] T023 [US2] Verify request URLs in browser Network tab show /api/v1/ prefix (proxied to https://edi.imotion.ai/api/v1/), not http://localhost:5320
- [x] T024 [US2] Test multiple API endpoints to ensure all requests route to real backend service
- [x] T025 [US2] Verify API responses have correct format and data structure from real backend

#### Error Handling Verification

- [x] T026 [US2] Test error handling: verify appropriate error messages are displayed when backend service is unavailable
- [x] T027 [US2] Test error handling: verify network errors are handled gracefully with user-friendly messages
- [x] T028 [US2] Verify error responses from backend are properly formatted and displayed

#### Network Inspection

- [x] T029 [US2] Verify all API requests in browser Network tab show correct target URL (/api/v1/endpoint proxied to https://edi.imotion.ai/api/v1/endpoint)
- [x] T030 [US2] Verify no requests are made to mock service URL (http://localhost:5320)
- [x] T031 [US2] Verify request headers (Authorization, Accept-Language) are correctly sent to backend
- [x] T032 [US2] Verify response headers and status codes from backend are handled correctly

**Checkpoint**: At this point, User Stories 1 AND 2 should both be complete - backend service is configured, mock service is disabled, and connectivity is verified

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Final validation and documentation

- [x] T033 [P] Verify all configuration changes follow existing patterns in apps/web-antd/vite.config.mts
- [x] T034 [P] Verify environment variables are correctly formatted and documented
- [x] T035 Verify configuration works in both development and production environments
- [x] T036 Verify backward compatibility: mock service can be re-enabled by setting VITE_NITRO_MOCK=true
- [x] T037 Verify API request format and structure remain unchanged when switching from mock to real backend
- [x] T038 Verify authentication flow works correctly with real backend service
- [x] T039 Verify CORS handling works correctly (proxy in development, backend CORS in production)
- [x] T040 Run quickstart.md validation checklist
- [x] T041 Verify all API endpoints tested and working with real backend
- [x] T042 Document configuration changes and environment variable requirements

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Story 1 (Phase 3)**: Depends on Foundational phase completion - Can start after Phase 2
- **User Story 2 (Phase 4)**: Depends on User Story 1 completion - Requires backend to be configured first
- **Polish (Phase 5)**: Depends on all user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2). No dependencies on other stories.
- **User Story 2 (P2)**: Depends on User Story 1 completion. Requires backend configuration to be in place before verification.

### Within User Story 1

- Environment configuration (T010-T014) can be done in parallel
- Vite proxy configuration (T015-T018) must be done sequentially (same file)
- Verification (T019-T021) depends on configuration completion

### Within User Story 2

- Connectivity testing (T022-T025) can be done in parallel with error handling (T026-T028)
- Network inspection (T029-T032) can be done in parallel with other verification tasks

### Parallel Opportunities

- **Phase 1**: T003 and T004 can run in parallel
- **Phase 2**: All tasks can run in parallel (verification tasks)
- **Phase 3 - User Story 1**:
  - T010, T011, T012 can run in parallel (reading/updating same file sequentially, but can prepare in parallel)
  - T013, T014 can run in parallel (different environment file)
  - T015-T018 must be sequential (same file)
  - T019-T021 can run after configuration
- **Phase 4 - User Story 2**:
  - T022-T025 can run in parallel
  - T026-T028 can run in parallel
  - T029-T032 can run in parallel
- **Phase 5**: T033 and T034 can run in parallel

---

## Parallel Example: User Story 1

```bash
# Launch environment configuration tasks:
Task: "Read existing .env.development file at project root and preserve all existing fields" (T010)
Task: "Add or update VITE_NITRO_MOCK=false in .env.development file" (T011)
Task: "Add or update VITE_GLOB_API_URL=/api/v1 in .env.development file" (T012)
Task: "Read existing .env.production file at project root and preserve all existing fields" (T013)
Task: "Add or update VITE_GLOB_API_URL=/api/v1 in .env.production file" (T014)

# After T010-T014 complete, update Vite proxy configuration:
Task: "Update proxy target in apps/web-antd/vite.config.mts" (T015)
Task: "Remove rewrite function from proxy configuration" (T016)
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Verify backend service is configured and mock service is disabled
5. Test basic API connectivity
6. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Configure Backend Service (User Story 1) → Test independently → Deploy/Demo (MVP!)
3. Verify Connectivity (User Story 2) → Test independently → Deploy/Demo
4. Polish → Final validation → Deploy/Demo
5. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: Environment configuration (T010-T014)
   - Developer B: Vite proxy configuration (T015-T018)
3. After User Story 1 complete:
   - Developer A: Connectivity testing (T022-T025)
   - Developer B: Error handling verification (T026-T028)
   - Developer C: Network inspection (T029-T032)
4. Stories complete and integrate independently

---

## Notes

- **[P] tasks** = different files, no dependencies
- **[Story] label** maps task to specific user story for traceability
- Each user story should be independently completable and testable
- **CRITICAL**: Only `apps/web-antd/vite.config.mts` may be modified in `apps/` directory
- **CRITICAL**: Environment files (`.env.development`, `.env.production`) are at project root
- **CRITICAL**: When updating `.env` files, preserve existing fields (e.g., `VITE_DEVTOOLS`)
- **CRITICAL**: `VITE_GLOB_API_URL` must use relative path `/api/v1` (not absolute URL)
- Configuration changes require development server restart to take effect
- Mock service can be re-enabled by setting `VITE_NITRO_MOCK=true`
- All API requests must preserve `/api/v1` prefix
- Backend base URL: `https://edi.imotion.ai` (without `/api/v1` suffix)
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence

---

## Task Summary

- **Total Tasks**: 42
- **Phase 1 (Setup)**: 4 tasks
- **Phase 2 (Foundational)**: 5 tasks
- **Phase 3 (User Story 1)**: 12 tasks
- **Phase 4 (User Story 2)**: 11 tasks
- **Phase 5 (Polish)**: 10 tasks
- **Parallel Opportunities**: 15+ tasks can run in parallel
- **MVP Scope**: Phases 1-3 (Setup + Foundational + US1 Configuration)
- **Full Feature**: All phases (1-5)
