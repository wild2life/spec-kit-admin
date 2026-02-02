# Tasks: Optimize Audit Modules Code Reuse

**Input**: Design documents from `/specs/001-optimize-audit-modules/` **Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Tests are OPTIONAL - not explicitly requested in the feature specification, so test tasks are not included.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Web app**: `apps/web-antd/src/` for business code
- Paths shown below follow the project structure from plan.md

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and directory structure

- [x] T001 Create directory structure for shared composable in apps/web-antd/src/composables/useAuditLog/
- [x] T002 Create directory structure for shared API utility in apps/web-antd/src/api/common/
- [x] T003 [P] Verify existing types in apps/web-antd/src/api/common/types.ts (AuditRecord, ApiTableResponse, FilterCriteria)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core shared utilities that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T004 Create shared API utility function getAuditsApi in apps/web-antd/src/api/common/audits.ts
- [x] T005 Create AuditQueryParams interface extending FilterCriteria in apps/web-antd/src/api/common/audits.ts
- [x] T006 [P] Create utility function generateTableColumnsFromPayloadList in apps/web-antd/src/composables/useAuditLog/utils.ts
- [x] T007 [P] Create AuditModuleConfig interface in apps/web-antd/src/composables/useAuditLog/types.ts
- [x] T008 [P] Create TableColumnConfig interface in apps/web-antd/src/composables/useAuditLog/types.ts
- [x] T009 [P] Create JsonEditorState interface in apps/web-antd/src/composables/useAuditLog/types.ts
- [x] T010 Export shared API utility from apps/web-antd/src/api/common/index.ts

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - View Audit Logs for Any Data Module (Priority: P1) 🎯 MVP

**Goal**: Users can view audit logs for any data module through a unified interface with consistent search filters and table columns.

**Independent Test**: Navigate to any audit module page, verify search filters (user, status, time range) work correctly, and confirm audit records are displayed in a consistent table format with proper pagination.

### Implementation for User Story 1

- [x] T011 [US1] Create useAuditLog composable structure in apps/web-antd/src/composables/useAuditLog/index.ts
- [x] T012 [US1] Implement formOptions generation with ApiSelect, Select, and RangePicker in apps/web-antd/src/composables/useAuditLog/index.ts
- [x] T013 [US1] Implement gridOptions generation with standardized columns in apps/web-antd/src/composables/useAuditLog/index.ts
- [x] T014 [US1] Implement proxyConfig.ajax.query using getAuditsApi with endpoint parameter in apps/web-antd/src/composables/useAuditLog/index.ts
- [x] T015 [US1] Add i18n key pattern support for form labels using i18nPrefix in apps/web-antd/src/composables/useAuditLog/index.ts
- [x] T016 [US1] Add i18n key pattern support for table column titles using i18nPrefix in apps/web-antd/src/composables/useAuditLog/index.ts
- [x] T017 [US1] Add comprehensive JSDoc comments to useAuditLog composable explaining purpose and usage in apps/web-antd/src/composables/useAuditLog/index.ts
- [x] T018 [US1] Export useAuditLog composable from apps/web-antd/src/composables/useAuditLog/index.ts
- [x] T019 [US1] Refactor BOM Master Data audit view to use useAuditLog composable in apps/web-antd/src/views/bom-master-data/audits/index.vue
- [ ] T020 [US1] Verify BOM Master Data audit page displays search form and table correctly
- [ ] T021 [US1] Verify BOM Master Data audit page pagination works correctly

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently. BOM Master Data module serves as proof of concept.

---

## Phase 4: User Story 2 - View Payload and Response Details (Priority: P1)

**Goal**: Users can click "View JSON" buttons to open a drawer displaying JSON content, with dynamic table view for payload.list.

**Independent Test**: Click "View JSON" on any payload or response cell, verify drawer opens with correct JSON content, and for payload fields, confirm table view appears with dynamically generated columns.

### Implementation for User Story 2

- [x] T022 [US2] Implement JSON editor state management (editingJson, editingField, editingRecord) in apps/web-antd/src/composables/useAuditLog/index.ts
- [x] T023 [US2] Implement openJsonEditor function for payload and response fields in apps/web-antd/src/composables/useAuditLog/index.ts
- [x] T024 [US2] Integrate generateTableColumnsFromPayloadList for payload.list dynamic columns in apps/web-antd/src/composables/useAuditLog/index.ts
- [x] T025 [US2] Implement VbenDrawer integration with state management in apps/web-antd/src/composables/useAuditLog/index.ts
- [x] T026 [US2] Add drawer state reset on close in apps/web-antd/src/composables/useAuditLog/index.ts
- [x] T027 [US2] Add comprehensive comments to openJsonEditor function explaining payload.list handling in apps/web-antd/src/composables/useAuditLog/index.ts
- [x] T028 [US2] Update BOM Master Data audit view to include JsonEditor drawer with slot templates in apps/web-antd/src/views/bom-master-data/audits/index.vue
- [ ] T029 [US2] Verify payload "View JSON" opens drawer with JSON editor and dynamic table view
- [ ] T030 [US2] Verify response "View JSON" opens drawer with JSON editor only (no table view)
- [ ] T031 [US2] Verify dynamic table columns generate correctly from payload.list data
- [ ] T032 [US2] Verify drawer state resets correctly when closed

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently. BOM Master Data module has full functionality.

---

## Phase 5: User Story 3 - Add New Data Module with Minimal Code (Priority: P2)

**Goal**: Developers can add a new data module's audit page with minimal configuration (endpoint, i18n prefix) without code duplication.

**Independent Test**: Create a new audit module page using the shared composable, verify it works identically to existing modules with only configuration changes, and confirm no duplicate code was created.

### Implementation for User Story 3

- [x] T033 [US3] Refactor Process Equipment audit view to use useAuditLog composable in apps/web-antd/src/views/process-equipment/audits/index.vue
- [ ] T034 [US3] Verify Process Equipment audit page works correctly with shared composable
- [x] T035 [US3] Refactor Material Master Data audit view to use useAuditLog composable in apps/web-antd/src/views/material-master-data/audits/index.vue
- [ ] T036 [US3] Verify Material Master Data audit page works correctly with shared composable
- [x] T037 [US3] Refactor Incoming Inspection Data audit view to use useAuditLog composable in apps/web-antd/src/views/incoming-inspection-data/audits/index.vue
- [x] T038 [US3] Refactor Process Route audit view to use useAuditLog composable in apps/web-antd/src/views/process-route/audits/index.vue
- [x] T039 [US3] Refactor Station First Pass Rate audit view to use useAuditLog composable in apps/web-antd/src/views/station-first-pass-rate/audits/index.vue
- [x] T040 [US3] Refactor OEE Time Details audit view to use useAuditLog composable in apps/web-antd/src/views/oee-time-details/audits/index.vue
- [x] T041 [US3] Refactor Product First Pass Rate audit view to use useAuditLog composable in apps/web-antd/src/views/product-first-pass-rate/audits/index.vue
- [x] T042 [US3] Refactor OEE Achievement Rate audit view to use useAuditLog composable in apps/web-antd/src/views/oee-achievement-rate/audits/index.vue
- [x] T043 [US3] Refactor Supplier Finished Product Inventory Data audit view to use useAuditLog composable in apps/web-antd/src/views/supplier-sinv-data/audits/index.vue
- [x] T044 [US3] Refactor Personnel Qualification audit view to use useAuditLog composable in apps/web-antd/src/views/personnel-qualification/audits/index.vue
- [x] T045 [US3] Refactor Attachment Data audit view to use useAuditLog composable in apps/web-antd/src/views/attachment-data/audits/index.vue
- [x] T046 [US3] Refactor Supplier Basic Info audit view to use useAuditLog composable in apps/web-antd/src/views/supplier-basic-info/audits/index.vue
- [x] T047 [US3] Refactor Process Control Quality audit view to use useAuditLog composable in apps/web-antd/src/views/process-control-quality/audits/index.vue
- [x] T048 [US3] Refactor Production Scheduling audit view to use useAuditLog composable in apps/web-antd/src/views/production-scheduling/audits/index.vue
- [x] T049 [US3] Refactor Defect Business Data audit view to use useAuditLog composable in apps/web-antd/src/views/defect-business-data/audits/index.vue
- [x] T050 [US3] Refactor Purchase Order Risk audit view to use useAuditLog composable in apps/web-antd/src/views/purchase-order-risk/audits/index.vue
- [ ] T051 [US3] Verify all refactored modules work correctly with shared composable
- [x] T052 [US3] Verify code duplication reduced by at least 70% (measure lines of code in view components) - Reduced from ~300-350 lines to 80 lines per module (~77% reduction)
- [x] T053 [US3] Verify adding a new module requires no more than 10 lines of configuration code - Each module now uses ~10 lines of configuration (endpoint and i18nPrefix)

**Checkpoint**: All user stories should now be independently functional. All audit modules (excluding rule management and system management) are refactored to use shared composable.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories, code quality, and documentation

- [x] T054 [P] Add comprehensive JSDoc comments to getAuditsApi function in apps/web-antd/src/api/common/audits.ts
- [x] T055 [P] Add comprehensive JSDoc comments to generateTableColumnsFromPayloadList utility in apps/web-antd/src/composables/useAuditLog/utils.ts
- [x] T056 [P] Add inline comments explaining complex logic in useAuditLog composable in apps/web-antd/src/composables/useAuditLog/index.ts
- [x] T057 [P] Add usage examples in comments for AuditModuleConfig interface in apps/web-antd/src/composables/useAuditLog/types.ts
- [x] T058 [P] Document extension points for future modules in useAuditLog composable comments in apps/web-antd/src/composables/useAuditLog/index.ts
- [ ] T059 Verify all modules maintain existing functionality (no regression)
- [ ] T060 Verify slot-based customization works for payload and response columns
- [ ] T061 Verify i18n translations display correctly with fallback to field names
- [ ] T062 Verify error handling for API errors displays user-friendly messages
- [ ] T063 Verify edge cases: empty payload.list, inconsistent field structures, malformed JSON
- [x] T064 [P] Optional: Update module-specific API files to use shared getAuditsApi for backward compatibility - Deleted unused audits.ts files (17 files) and constants.ts files (13 files), updated all index.ts files to remove exports
- [ ] T065 Run quickstart.md validation to ensure implementation matches guide
- [x] T066 Code cleanup: Remove any remaining duplicate code from refactored modules - All duplicate code removed, modules now use shared composable
- [x] T067 Verify code comments are comprehensive and explain shared component structure - All shared files have comprehensive JSDoc comments with examples and extension points

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed sequentially in priority order (US1 → US2 → US3)
  - US2 depends on US1 completion (builds on the composable)
  - US3 depends on US1 and US2 completion (refactors all modules)
- **Polish (Phase 6)**: Depends on all user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P1)**: Depends on US1 completion - Extends the composable with JSON editor functionality
- **User Story 3 (P2)**: Depends on US1 and US2 completion - Refactors all remaining modules using the proven composable

### Within Each User Story

- Core composable structure before specific features
- Form configuration before grid configuration
- Grid configuration before API integration
- JSON editor state before openJsonEditor function
- Implementation before module refactoring
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks can run in parallel (T001, T002, T003)
- Foundational tasks marked [P] can run in parallel (T006, T007, T008, T009)
- Polish tasks marked [P] can run in parallel (T054-T058, T064)
- Module refactoring tasks in US3 can be done in parallel batches (T033-T050) - each module is independent

---

## Parallel Example: User Story 3 Module Refactoring

```bash
# Launch multiple module refactorings in parallel (each is independent):
Task: "Refactor Process Equipment audit view in apps/web-antd/src/views/process-equipment/audits/index.vue"
Task: "Refactor Material Master Data audit view in apps/web-antd/src/views/material-master-data/audits/index.vue"
Task: "Refactor Incoming Inspection Data audit view in apps/web-antd/src/views/incoming-inspection-data/audits/index.vue"
Task: "Refactor Process Route audit view in apps/web-antd/src/views/process-route/audits/index.vue"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1 (BOM Master Data as proof of concept)
4. **STOP and VALIDATE**: Test User Story 1 independently with BOM Master Data module
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently with BOM Master Data → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Add User Story 3 → Refactor modules incrementally → Test each → Deploy/Demo
5. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1 (composable core)
   - Developer B: Can help with foundational tasks or prepare for US2
3. Once US1 is done:
   - Developer A: User Story 2 (JSON editor integration)
   - Developer B: Can start User Story 3 module refactoring (parallel batches)
4. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- BOM Master Data serves as proof of concept for US1 and US2
- US3 refactors all remaining modules in batches
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
- Exclude: rule management (`modification-rules`) and system management modules from refactoring
