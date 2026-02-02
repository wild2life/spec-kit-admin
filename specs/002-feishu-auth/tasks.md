# Tasks: Feishu Third-Party Authentication

**Input**: Design documents from `/specs/002-feishu-auth/` **Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Tests are not explicitly requested in the specification. Focus on manual verification and integration testing.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2)
- Include exact file paths in descriptions

## Path Conventions

- All code changes must be in `apps/web-antd/` directory only
- No modifications to `packages/` directory allowed

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Verify project structure and existing authentication infrastructure

- [x] T001 Verify existing authentication infrastructure in apps/web-antd/src/store/auth.ts
- [x] T002 Verify existing login API structure in apps/web-antd/src/api/core/auth.ts
- [x] T003 Verify existing login page structure in apps/web-antd/src/views/\_core/authentication/login.vue
- [x] T004 [P] Verify internationalization structure in apps/web-antd/src/locales/langs/

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T005 Verify username/password login API endpoint `/login` is functional
- [x] T006 Verify user info API endpoint `/users/profile` is functional
- [x] T007 Verify AuthenticationLogin component supports `third-party-login` slot
- [x] T008 Verify useAuthStore structure and existing authLogin method
- [x] T009 Verify environment configuration for production vs development URLs

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Username/Password Login Verification (Priority: P1) 🎯 MVP

**Goal**: Ensure existing username/password login functionality remains functional and unaffected by Feishu login implementation

**Independent Test**: Access the login page, enter valid username and password credentials, and successfully authenticate. Verify the system authenticates the user and grants access without any degradation.

### Verification for User Story 1

- [x] T010 [US1] Verify username/password login form renders correctly in apps/web-antd/src/views/\_core/authentication/login.vue
- [x] T011 [US1] Verify authLogin method in apps/web-antd/src/store/auth.ts handles username/password authentication
- [x] T012 [US1] Verify login API call in apps/web-antd/src/api/core/auth.ts works correctly
- [x] T013 [US1] Test successful login flow: form submission → API call → token storage → user info fetch → redirect
- [x] T014 [US1] Test error handling: invalid credentials display appropriate error messages
- [x] T015 [US1] Verify login page does not interfere with Feishu login button placement

**Checkpoint**: At this point, User Story 1 (username/password login) should be fully functional and unaffected by Feishu implementation

---

## Phase 4: User Story 2 - Feishu Third-Party Login (Priority: P2)

**Goal**: Users can log in using their Feishu account credentials through a third-party authentication flow. Clicking the Feishu login button redirects to Feishu authentication interface, and after successful authentication, Feishu redirects back with an authorization code that is processed to complete login.

**Independent Test**: Click the Feishu login button, be redirected to Feishu authentication, complete authentication, and be redirected back with an authentication code. Verify the system processes the code and authenticates the user successfully.

### Implementation for User Story 2

#### API Layer

- [x] T016 [P] [US2] Add FeishuLoginParams interface to apps/web-antd/src/api/core/auth.ts
- [x] T017 [US2] Add feishuLoginApi function in apps/web-antd/src/api/core/auth.ts (depends on T016)

#### Store Layer

- [x] T018 [US2] Add feishuAuthLogin method to useAuthStore in apps/web-antd/src/store/auth.ts (depends on T017)
- [x] T019 [US2] Implement code exchange logic in feishuAuthLogin method in apps/web-antd/src/store/auth.ts
- [x] T020 [US2] Implement error handling for Feishu authentication failures in apps/web-antd/src/store/auth.ts
- [x] T021 [US2] Implement user info fetch and token storage in feishuAuthLogin method in apps/web-antd/src/store/auth.ts

#### Component Layer

- [x] T022 [P] [US2] Create FeishuLogin component in apps/web-antd/src/views/\_core/authentication/feishu-login.vue
- [x] T023 [US2] Implement Feishu OAuth URL construction in apps/web-antd/src/views/\_core/authentication/feishu-login.vue (depends on T022)
- [x] T024 [US2] Implement environment-specific redirect URI logic in apps/web-antd/src/views/\_core/authentication/feishu-login.vue
- [x] T025 [US2] Add inline SVG Feishu icon to apps/web-antd/src/views/\_core/authentication/feishu-login.vue
- [x] T026 [US2] Integrate FeishuLogin component into login page via third-party-login slot in apps/web-antd/src/views/\_core/authentication/login.vue (depends on T022)
- [x] T027 [US2] Add code detection logic in onMounted hook in apps/web-antd/src/views/\_core/authentication/login.vue
- [x] T028 [US2] Add error parameter detection and handling in apps/web-antd/src/views/\_core/authentication/login.vue
- [x] T029 [US2] Implement code processing trigger in apps/web-antd/src/views/\_core/authentication/login.vue (depends on T018)
- [x] T030 [US2] Add duplicate code processing prevention in apps/web-antd/src/views/\_core/authentication/login.vue
- [x] T031 [US2] Implement URL cleanup after code processing in apps/web-antd/src/views/\_core/authentication/login.vue

#### Internationalization

- [x] T032 [P] [US2] Add feishuLogin key to auth section in apps/web-antd/src/locales/langs/zh-CN/page.json
- [x] T033 [P] [US2] Add feishuLoginError key to auth section in apps/web-antd/src/locales/langs/zh-CN/page.json
- [x] T034 [P] [US2] Add feishuLoginCancelled key to auth section in apps/web-antd/src/locales/langs/zh-CN/page.json
- [x] T035 [P] [US2] Add feishuLogin key to auth section in apps/web-antd/src/locales/langs/en-US/page.json
- [x] T036 [P] [US2] Add feishuLoginError key to auth section in apps/web-antd/src/locales/langs/en-US/page.json
- [x] T037 [P] [US2] Add feishuLoginCancelled key to auth section in apps/web-antd/src/locales/langs/en-US/page.json

#### Integration Testing

- [x] T038 [US2] Test Feishu login button click redirects to Feishu authentication interface
- [x] T039 [US2] Test successful Feishu authentication flow: click button → authenticate → return with code → login
- [x] T040 [US2] Test error handling: user cancels authentication at Feishu interface
- [x] T041 [US2] Test error handling: invalid or expired authentication code
- [x] T042 [US2] Test both authentication methods work simultaneously on login page
- [x] T043 [US2] Verify code processing does not interfere with username/password login flow

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently and simultaneously

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories and final validation

- [x] T044 [P] Verify all code follows playground code style patterns
- [x] T045 [P] Run linting and fix any errors in apps/web-antd/src/
- [x] T046 [P] Verify TypeScript compilation passes without errors
- [x] T047 Verify internationalization coverage: all user-facing text is properly translated
- [x] T048 Verify error messages are user-friendly and properly displayed
- [x] T049 Verify performance: code processing completes within 2 seconds
- [x] T050 Verify security: redirect URIs are properly validated
- [x] T051 Run quickstart.md validation checklist
- [x] T052 Verify both authentication methods maintain consistent UX patterns
- [x] T053 Verify mobile responsive layout for login page with Feishu button

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Story 1 (Phase 3)**: Depends on Foundational phase completion - Verification only
- **User Story 2 (Phase 4)**: Depends on Foundational phase completion - Can start after US1 verification
- **Polish (Phase 5)**: Depends on all user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Verification tasks - Can start after Foundational (Phase 2). No dependencies on other stories.
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) and US1 verification. Should be independently testable.

### Within User Story 2

- API layer (T016-T017) before Store layer (T018-T021)
- Store layer (T018-T021) before Component layer (T022-T031)
- Component creation (T022) before integration (T026)
- Code detection (T027-T031) depends on Store method (T018)
- Internationalization (T032-T037) can be done in parallel with implementation

### Parallel Opportunities

- **Phase 1**: T004 can run in parallel with T001-T003
- **Phase 2**: All tasks can run in parallel (verification tasks)
- **Phase 4 - User Story 2**:
  - T016, T022, T032-T037 can run in parallel (different files, no dependencies)
  - T032-T037 (i18n tasks) can all run in parallel
  - After T016-T017 complete: T018-T021 can proceed
  - After T022-T025 complete: T026-T031 can proceed
- **Phase 5**: T044-T046 can run in parallel

---

## Parallel Example: User Story 2

```bash
# Launch API interface and component creation in parallel:
Task: "Add FeishuLoginParams interface to apps/web-antd/src/api/core/auth.ts" (T016)
Task: "Create FeishuLogin component in apps/web-antd/src/views/_core/authentication/feishu-login.vue" (T022)
Task: "Add feishuLogin key to auth section in apps/web-antd/src/locales/langs/zh-CN/page.json" (T032)
Task: "Add feishuLogin key to auth section in apps/web-antd/src/locales/langs/en-US/page.json" (T035)

# After T016 completes, launch store implementation:
Task: "Add feishuLoginApi function in apps/web-antd/src/api/core/auth.ts" (T017)
Task: "Add feishuAuthLogin method to useAuthStore in apps/web-antd/src/store/auth.ts" (T018)

# After T022-T025 complete, launch login page integration:
Task: "Integrate FeishuLogin component into login page via third-party-login slot" (T026)
Task: "Add code detection logic in onMounted hook" (T027)
```

---

## Implementation Strategy

### MVP First (User Story 1 Verification Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1 Verification
4. **STOP and VALIDATE**: Verify username/password login still works
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Verify User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Polish → Final validation → Deploy/Demo
5. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1 Verification
   - Developer B: User Story 2 API + Store layer (T016-T021)
   - Developer C: User Story 2 Component layer (T022-T025) + i18n (T032-T037)
3. After components ready:
   - Developer A: User Story 2 Integration (T026-T031)
   - Developer B: User Story 2 Testing (T038-T043)
4. Stories complete and integrate independently

---

## Notes

- **[P] tasks** = different files, no dependencies
- **[Story] label** maps task to specific user story for traceability
- Each user story should be independently completable and testable
- **CRITICAL**: All code changes must be in `apps/web-antd/` directory only
- **CRITICAL**: Do not modify any files in `packages/` directory
- Use `AuthenticationLogin` component's `third-party-login` slot for Feishu button
- Feishu icon must be inline SVG (no dependency on packages/icons)
- Internationalization keys go to `apps/web-antd/src/locales/langs/*/page.json`
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence

---

## Task Summary

- **Total Tasks**: 53
- **Phase 1 (Setup)**: 4 tasks
- **Phase 2 (Foundational)**: 5 tasks
- **Phase 3 (User Story 1)**: 6 tasks
- **Phase 4 (User Story 2)**: 28 tasks
- **Phase 5 (Polish)**: 10 tasks
- **Parallel Opportunities**: 15+ tasks can run in parallel
- **MVP Scope**: Phases 1-3 (Setup + Foundational + US1 Verification)
- **Full Feature**: All phases (1-5)
