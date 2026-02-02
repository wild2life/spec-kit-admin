---
description: 'Task list for Material Master Data Module implementation'
---

# Tasks: Material Master Data Module

**Input**: Design documents from `/specs/001-material-master-data/` **Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Tests are not explicitly requested in the specification. Focus on implementation tasks.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2)
- Include exact file paths in descriptions

## Path Conventions

- **Web app**: `apps/web-antd/src/` for all business code
- Routes: `apps/web-antd/src/router/routes/modules/`
- Views: `apps/web-antd/src/views/`
- API: `apps/web-antd/src/api/`
- i18n: `apps/web-antd/src/locales/langs/`

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Create directory structure for material-master-data feature in apps/web-antd/src/views/material-master-data/
- [x] T002 [P] Create API directory structure in apps/web-antd/src/api/material-master-data/
- [x] T003 [P] Create internationalization files: apps/web-antd/src/locales/langs/zh-CN/materialMasterData.json
- [x] T004 [P] Create internationalization files: apps/web-antd/src/locales/langs/en-US/materialMasterData.json

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T005 Create nested route configuration in apps/web-antd/src/router/routes/modules/material-master-data.ts with parent route /sqe_supplier_bom and children /audits and /reviews
- [x] T006 [P] Create TypeScript interfaces for MaterialMasterDataRecord in apps/web-antd/src/api/material-master-data/types.ts
- [x] T007 [P] Create TypeScript interfaces for FilterCriteria in apps/web-antd/src/api/material-master-data/types.ts
- [x] T008 [P] Create TypeScript interfaces for ApiResponse in apps/web-antd/src/api/material-master-data/types.ts
- [x] T009 Create API index file in apps/web-antd/src/api/material-master-data/index.ts to export all API functions

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Review Log (Priority: P1) 🎯 MVP

**Goal**: Display all material master data records from MES with filtering capabilities (user, status, time range) in a table format

**Independent Test**: Can be fully tested by accessing the Review Log menu, viewing the data table, and applying filters. Delivers value by providing complete audit trail of material master data submissions.

### Implementation for User Story 1

- [x] T010 [US1] Create Review Log API function in apps/web-antd/src/api/material-master-data/audits.ts with getAuditsApi function calling GET /edi/supplierProMaterialData/audits
- [x] T011 [US1] Export audits API from apps/web-antd/src/api/material-master-data/index.ts
- [x] T012 [US1] Create Review Log page component in apps/web-antd/src/views/material-master-data/audits/index.vue using Vue 3 Composition API with <script setup>
- [x] T013 [US1] Implement filter form in Review Log page using VbenForm with fields: user (Select), status (Select), time range (RangePicker) following playground/src/views/examples/vxe-table/form.vue pattern
- [x] T014 [US1] Implement data table in Review Log page using useVbenVxeGrid composable with columns for materialId, materialName, userName, submissionStatus, createdAt following playground/src/views/examples/vxe-table/form.vue pattern
- [x] T015 [US1] Integrate API call in Review Log page using proxyConfig.ajax.query to fetch data from getAuditsApi with filter parameters (page, limit, user_id, status, created_at_from, created_at_to)
- [x] T016 [US1] Add pagination configuration to table in Review Log page using pagerConfig in gridOptions
- [x] T017 [US1] Add loading state handling in Review Log page to display loading indicators while fetching data
- [x] T018 [US1] Add error handling in Review Log page to display error messages when API calls fail
- [x] T019 [US1] Add empty state handling in Review Log page to display message when filters return no results
- [x] T020 [US1] Add internationalization support in Review Log page using $t() function for all user-facing text (labels, headers, status values)

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - Manual Review (Priority: P2)

**Goal**: Display invalid material master data records requiring manual correction, allow users to edit and correct data, then submit corrected data to Chery system

**Independent Test**: Can be fully tested by accessing the Manual Review menu, viewing invalid data records, modifying data fields, and submitting corrected data. Delivers value by ensuring only valid data reaches the Chery system.

### Implementation for User Story 2

- [x] T021 [US2] Create Manual Review API function in apps/web-antd/src/api/material-master-data/reviews.ts with getReviewsApi function calling GET /edi/supplierProMaterialData/reviews
- [x] T022 [US2] Create update review record API function in apps/web-antd/src/api/material-master-data/reviews.ts with updateReviewRecordApi function calling PUT /edi/supplierProMaterialData/reviews/{id}
- [x] T023 [US2] Export reviews API from apps/web-antd/src/api/material-master-data/index.ts
- [x] T024 [US2] Create Manual Review page component in apps/web-antd/src/views/material-master-data/reviews/index.vue using Vue 3 Composition API with <script setup>
- [x] T025 [US2] Implement filter form in Manual Review page using VbenForm with fields: user (Select), status (Select), time range (RangePicker) following playground/src/views/examples/vxe-table/form.vue pattern
- [x] T026 [US2] Implement data table in Manual Review page using useVbenVxeGrid composable with columns for materialId, materialName, userName, submissionStatus, validationStatus, createdAt following playground/src/views/examples/vxe-table/form.vue pattern
- [x] T027 [US2] Add edit action column to table in Manual Review page with edit button for each row
- [x] T028 [US2] Create edit modal/drawer component in Manual Review page using VbenModal or VbenDrawer for editing record fields
- [x] T029 [US2] Implement edit form in modal/drawer using VbenForm with fields for materialId, materialName, and materialProperties
- [x] T030 [US2] Integrate API call in Manual Review page using proxyConfig.ajax.query to fetch invalid records from getReviewsApi with filter parameters
- [x] T031 [US2] Implement save functionality in edit modal/drawer to update local record state when user modifies fields
- [x] T032 [US2] Implement submit functionality in Manual Review page to call updateReviewRecordApi with corrected data and push to Chery system
- [x] T033 [US2] Update table data after successful submission in Manual Review page to reflect updated submissionStatus
- [x] T034 [US2] Add loading state handling in Manual Review page to display loading indicators while fetching data and submitting
- [x] T035 [US2] Add error handling in Manual Review page to display error messages when API calls fail (including Chery system unavailable scenarios)
- [x] T036 [US2] Add empty state handling in Manual Review page to display message when filters return no invalid records
- [x] T037 [US2] Add internationalization support in Manual Review page using $t() function for all user-facing text (labels, headers, status values, error messages)

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [x] T038 [P] Add mobile responsive layout using TailwindCSS responsive classes (sm:, md:, lg:) to both Review Log and Manual Review pages
- [x] T039 [P] Ensure table is horizontally scrollable on mobile devices in both pages
- [x] T040 [P] Stack filter form fields vertically on mobile breakpoints in both pages
- [x] T041 [P] Optimize bundle size by ensuring route components are lazy loaded using () => import() syntax
- [x] T042 [P] Verify performance targets: initial page load < 1.5s, JS first bundle < 120KB, filter operations < 2s
- [x] T043 [P] Add proper TypeScript types to all components and API functions (no any types)
- [x] T044 [P] Ensure all code follows playground code style patterns (formatting, naming conventions, structure)
- [x] T045 [P] Run linting and fix any linting errors in all created files
- [x] T046 [P] Verify internationalization coverage: all user-facing text in both pages is translated (zh-CN and en-US)
- [x] T047 [P] Test error scenarios: API unavailable, network errors, empty results, invalid filter combinations
- [x] T048 [P] Verify route paths match menu hierarchy: /sqe_supplier_bom/audits and /sqe_supplier_bom/reviews
- [x] T049 [P] Validate that all Vben components are used correctly (VbenForm, VbenModal/VbenDrawer, useVbenVxeGrid)
- [x] T050 [P] Run quickstart.md validation checklist

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2)
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - Independent from US1, can be implemented in parallel

### Within Each User Story

- API functions before page components
- Filter form before table integration
- Table implementation before API integration
- Basic functionality before error handling and polish
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel (T002, T003, T004)
- All Foundational tasks marked [P] can run in parallel (T006, T007, T008)
- Once Foundational phase completes, User Stories 1 and 2 can start in parallel (if team capacity allows)
- Within User Story 1: T010 and T011 can be done together, T013-T020 can be done in parallel after T012
- Within User Story 2: T021-T023 can be done together, T025-T037 can be done in parallel after T024
- All Polish tasks marked [P] can run in parallel

---

## Parallel Example: User Story 1

```bash
# Launch API setup tasks together:
Task: "Create Review Log API function in apps/web-antd/src/api/material-master-data/audits.ts"
Task: "Export audits API from apps/web-antd/src/api/material-master-data/index.ts"

# Launch table implementation tasks together (after T012):
Task: "Implement filter form in Review Log page using VbenForm"
Task: "Implement data table in Review Log page using useVbenVxeGrid"
Task: "Add pagination configuration to table in Review Log page"
```

---

## Parallel Example: User Story 2

```bash
# Launch API setup tasks together:
Task: "Create Manual Review API function in apps/web-antd/src/api/material-master-data/reviews.ts"
Task: "Create update review record API function in apps/web-antd/src/api/material-master-data/reviews.ts"
Task: "Export reviews API from apps/web-antd/src/api/material-master-data/index.ts"

# Launch implementation tasks together (after T024):
Task: "Implement filter form in Manual Review page using VbenForm"
Task: "Implement data table in Manual Review page using useVbenVxeGrid"
Task: "Add edit action column to table in Manual Review page"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1 (Review Log)
   - Developer B: User Story 2 (Manual Review)
3. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
- All components must use Vue 3 Composition API with `<script setup>` syntax
- All code must follow playground code style patterns
- All user-facing text must use internationalization ($t() function)
- All tables must use useVbenVxeGrid composable
- All forms must use VbenForm component
- All modals/drawers must use VbenModal or VbenDrawer components
