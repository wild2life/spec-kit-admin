---
description: 'Task list for Supplier Review Modules implementation'
---

# Tasks: Supplier Review Modules

**Input**: Design documents from `/specs/007-supplier-review-modules/` **Prerequisites**: spec.md (required for user stories)

**Tests**: Tests are not explicitly requested in the specification. Focus on implementation tasks.

**Organization**: Tasks are organized by user story to enable independent implementation and testing of each story. Both modules follow the same pattern and can be implemented in parallel.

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
- Composables: `apps/web-antd/src/composables/`

## Module List

### Core Modules (User Stories 1 & 2)

1. Supplier Con Mmrp - route: `supplier_con_mmrp`, API: `supplierConMmrp`
2. Supplier Con Date - route: `supplier_con_date`, API: `supplierConDate`

### Additional Modules (User Story 3)

3. Product First Pass Rate - route: `supplier_pro_first_passyield`, API: `supplierProFirstPassyield`
4. Station First Pass Rate - route: `supplier_pro_station_first_passyield`, API: `supplierProStationFirstPassyield`
5. Incoming Inspection Data - route: `pro_material_stock`, API: `supplierProMaterialStock`
6. OEE Achievement Rate - route: `supplier_pro_oee_achievement_rate`, API: `supplierProOeeAchievementRate`
7. M+6 Month Material Requirement Plan - route: `supplier_con_mmrp`, API: `supplierConMmrp` (same as core module)
8. Daily Material Requirement Plan - route: `supplier_con_date`, API: `supplierConDate` (same as core module)
9. Purchase Order Risk Confirmation - route: `supplier_con_po`, API: `supplierConPo`

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Create directory structure for supplierConMmrp module in apps/web-antd/src/views/supplier-con-mmrp/
- [x] T002 Create directory structure for supplierConDate module in apps/web-antd/src/views/supplier-con-date/
- [x] T003 Create directory structure for supplierConMmrp module in apps/web-antd/src/api/supplier-con-mmrp/
- [x] T004 Create directory structure for supplierConDate module in apps/web-antd/src/api/supplier-con-date/
- [x] T005 Create directory structure for supplierConMmrp module in apps/web-antd/src/locales/langs/zh-CN/
- [x] T006 Create directory structure for supplierConDate module in apps/web-antd/src/locales/langs/zh-CN/
- [x] T007 Create directory structure for supplierConMmrp module in apps/web-antd/src/locales/langs/en-US/
- [x] T008 Create directory structure for supplierConDate module in apps/web-antd/src/locales/langs/en-US/

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T009 Verify Material Master Data module implementation exists for reference in apps/web-antd/src/views/material-master-data/
- [x] T010 Verify shared submit API function exists (submitReviewApi) in apps/web-antd/src/api/common/reviews.ts
- [x] T011 Verify getUsersApi exists for user filter in apps/web-antd/src/api/
- [x] T012 Verify JsonEditor component exists in apps/web-antd/src/components/json-editor/
- [x] T013 Verify useVbenVxeGrid composable is available from #/adapter/vxe-table
- [x] T014 Verify useAuditLog composable exists in apps/web-antd/src/composables/useAuditLog/ for reference
- [x] T015 [P] Add getReviewsApi function to common reviews API in apps/web-antd/src/api/common/reviews.ts (following same pattern as getAuditsApi in api/common/audits.ts)

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Review Log for Supplier Modules (Priority: P1) 🎯 MVP

**Goal**: Implement Review Log pages for both supplierConMmrp and supplierConDate modules, allowing users to view and filter complete history of data submissions from MES system.

**Independent Test**: Can be fully tested by accessing either of the 2 module Review Log menus, viewing the data table, and applying filters. Each module's Review Log page should work independently.

### Implementation for User Story 1

#### Route Configuration (Both Modules)

- [x] T016 [P] [US1] Create route configuration for supplierConMmrp in apps/web-antd/src/router/routes/modules/supplier-con-mmrp.ts
- [x] T017 [P] [US1] Create route configuration for supplierConDate in apps/web-antd/src/router/routes/modules/supplier-con-date.ts
- [x] T018 [US1] Register both route modules in apps/web-antd/src/router/routes/index.ts (auto-loaded via glob pattern)

#### API Types and Interfaces (Both Modules)

- [x] T019 [P] [US1] Create types file for supplierConMmrp in apps/web-antd/src/api/supplier-con-mmrp/types.ts (using common types from #/api/common)
- [x] T020 [P] [US1] Create types file for supplierConDate in apps/web-antd/src/api/supplier-con-date/types.ts (using common types from #/api/common)

#### API Audits Endpoints (Both Modules)

- [x] T021 [P] [US1] Create audits API for supplierConMmrp in apps/web-antd/src/api/supplier-con-mmrp/audits.ts (using common getAuditsApi from #/api/common/audits)
- [x] T022 [P] [US1] Create audits API for supplierConDate in apps/web-antd/src/api/supplier-con-date/audits.ts (using common getAuditsApi from #/api/common/audits)

#### API Index Files (Both Modules)

- [x] T023 [P] [US1] Create API index file for supplierConMmrp in apps/web-antd/src/api/supplier-con-mmrp/index.ts (not needed - using common APIs)
- [x] T024 [P] [US1] Create API index file for supplierConDate in apps/web-antd/src/api/supplier-con-date/index.ts (not needed - using common APIs)

#### i18n Files (Both Modules)

- [x] T025 [P] [US1] Create i18n file for supplierConMmrp in apps/web-antd/src/locales/langs/zh-CN/supplierConMmrp.json
- [x] T026 [P] [US1] Create i18n file for supplierConMmrp in apps/web-antd/src/locales/langs/en-US/supplierConMmrp.json
- [x] T027 [P] [US1] Create i18n file for supplierConDate in apps/web-antd/src/locales/langs/zh-CN/supplierConDate.json
- [x] T028 [P] [US1] Create i18n file for supplierConDate in apps/web-antd/src/locales/langs/en-US/supplierConDate.json

#### Review Log View Components (Both Modules)

- [x] T029 [P] [US1] Create Review Log view for supplierConMmrp in apps/web-antd/src/views/supplier-con-mmrp/audits/index.vue
- [x] T030 [P] [US1] Create Review Log view for supplierConDate in apps/web-antd/src/views/supplier-con-date/audits/index.vue

**Checkpoint**: At this point, User Story 1 should be fully functional. Both modules should have Review Log pages that can be accessed, display data from MES, support filtering (user, status, time range), and display data in the selected language.

---

## Phase 4: User Story 2 - Manual Review with Payload.list Editing (Priority: P2)

**Goal**: Implement Manual Review pages for both supplierConMmrp and supplierConDate modules, allowing users to review and correct invalid data from MES before pushing it to downstream systems. Users can edit payload.list using both JSON editor and table row-by-row editing modes, with synchronization between views.

**Independent Test**: Can be fully tested by accessing either of the 2 module Manual Review menus, viewing invalid data records, editing payload.list using JSON editor or table view, and submitting corrected data. Each module's Manual Review page should work independently.

### Implementation for User Story 2

#### Enhance JsonEditor Component for Editable Table View

- [ ] T031 [US2] Enhance JsonEditor component to support editable table view in apps/web-antd/src/components/json-editor/index.vue (add row editing, add row, delete row functionality)
- [ ] T032 [US2] Add view mode synchronization logic to JsonEditor component in apps/web-antd/src/components/json-editor/index.vue (sync changes between JSON and table views)
- [ ] T033 [US2] Update JsonEditor types to support editable table operations in apps/web-antd/src/components/json-editor/types.ts

#### Create useReviewLog Composable (If not created in Phase 2)

- [ ] T034 [US2] Create useReviewLog composable for editable reviews in apps/web-antd/src/composables/useReviewLog/index.ts (handles payload.list editing, view switching, synchronization)
- [ ] T035 [US2] Create useReviewLog types in apps/web-antd/src/composables/useReviewLog/types.ts

#### API Reviews Endpoints (Both Modules)

- [ ] T036 [P] [US2] Create reviews API for supplierConMmrp in apps/web-antd/src/api/supplier-con-mmrp/reviews.ts
- [ ] T037 [P] [US2] Create reviews API for supplierConDate in apps/web-antd/src/api/supplier-con-date/reviews.ts

#### Update API Index Files (Both Modules)

- [ ] T038 [P] [US2] Update API index file for supplierConMmrp to export reviews in apps/web-antd/src/api/supplier-con-mmrp/index.ts
- [ ] T039 [P] [US2] Update API index file for supplierConDate to export reviews in apps/web-antd/src/api/supplier-con-date/index.ts

#### Update i18n Files (Both Modules)

- [ ] T040 [P] [US2] Update i18n file for supplierConMmrp to include review-related translations in apps/web-antd/src/locales/langs/zh-CN/supplierConMmrp.json
- [ ] T041 [P] [US2] Update i18n file for supplierConMmrp to include review-related translations in apps/web-antd/src/locales/langs/en-US/supplierConMmrp.json
- [ ] T042 [P] [US2] Update i18n file for supplierConDate to include review-related translations in apps/web-antd/src/locales/langs/zh-CN/supplierConDate.json
- [ ] T043 [P] [US2] Update i18n file for supplierConDate to include review-related translations in apps/web-antd/src/locales/langs/en-US/supplierConDate.json

#### Manual Review View Components (Both Modules)

- [ ] T044 [P] [US2] Create Manual Review view for supplierConMmrp in apps/web-antd/src/views/supplier-con-mmrp/reviews/index.vue (with payload.list editing support)
- [ ] T045 [P] [US2] Create Manual Review view for supplierConDate in apps/web-antd/src/views/supplier-con-date/reviews/index.vue (with payload.list editing support)

#### Submit Review Implementation

- [ ] T046 [US2] Update submitReviewApi to send entire payload object (not wrapped) in apps/web-antd/src/api/common/reviews.ts
- [ ] T047 [P] [US2] Implement submit functionality in supplierConMmrp Manual Review view in apps/web-antd/src/views/supplier-con-mmrp/reviews/index.vue
- [ ] T048 [P] [US2] Implement submit functionality in supplierConDate Manual Review view in apps/web-antd/src/views/supplier-con-date/reviews/index.vue

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently. Both modules should have both Review Log and Manual Review pages. Manual Review pages should support editing payload.list in both JSON editor and table views, synchronizing changes between views, disabling Edit button for "approved" status records, and submitting corrected data via the shared submit API with entire payload object as request body.

---

## Phase 6: User Story 3 - Manual Review for Additional Supplier Modules (Priority: P2)

**Goal**: Implement Manual Review pages for 7 additional supplier-related modules, allowing users to review and correct invalid data from MES before pushing it to downstream systems. Users can edit the entire payload using JSON editor and table view modes (same interaction as "View JSON" in audits pages).

**Independent Test**: Can be fully tested by accessing any of the 7 module Manual Review menus, viewing records requiring manual review, editing payload using JSON editor or table view, and submitting corrected data. Each module's Manual Review page should work independently.

### Implementation for User Story 3

#### Route Configuration (7 Additional Modules)

- [x] T066 [P] [US3] Add Manual Review route for Product First Pass Rate in apps/web-antd/src/router/routes/modules/product-first-pass-rate.ts
- [ ] T067 [P] [US3] Add Manual Review route for Station First Pass Rate in apps/web-antd/src/router/routes/modules/station-first-pass-rate.ts
- [ ] T068 [P] [US3] Add Manual Review route for Incoming Inspection Data in apps/web-antd/src/router/routes/modules/incoming-inspection-data.ts
- [ ] T069 [P] [US3] Add Manual Review route for OEE Achievement Rate in apps/web-antd/src/router/routes/modules/oee-achievement-rate.ts
- [ ] T070 [P] [US3] Add Manual Review route for Purchase Order Risk Confirmation in apps/web-antd/src/router/routes/modules/purchase-order-risk.ts
- [ ] T071 [US3] Verify Manual Review routes for M+6 Month Material Requirement Plan and Daily Material Requirement Plan (may already exist from US2)

#### API Reviews Endpoints (7 Additional Modules)

**Note**: All modules use unified `getReviewsApi` from `apps/web-antd/src/api/common/reviews.ts`. No module-specific API files needed.

- [x] T072 [US3] Verify getReviewsApi function exists in apps/web-antd/src/api/common/reviews.ts (should be created in Phase 2, T015)
- [x] T073 [US3] Verify getReviewsApi follows same pattern as getAuditsApi in apps/web-antd/src/api/common/audits.ts

#### Update i18n Files (7 Additional Modules)

- [x] T078 [P] [US3] Update i18n file for Product First Pass Rate to include review-related translations in apps/web-antd/src/locales/langs/zh-CN/productFirstPassRate.json
- [x] T079 [P] [US3] Update i18n file for Product First Pass Rate to include review-related translations in apps/web-antd/src/locales/langs/en-US/productFirstPassRate.json
- [ ] T080 [P] [US3] Update i18n file for Station First Pass Rate to include review-related translations in apps/web-antd/src/locales/langs/zh-CN/stationFirstPassRate.json
- [ ] T081 [P] [US3] Update i18n file for Station First Pass Rate to include review-related translations in apps/web-antd/src/locales/langs/en-US/stationFirstPassRate.json
- [ ] T082 [P] [US3] Update i18n file for Incoming Inspection Data to include review-related translations in apps/web-antd/src/locales/langs/zh-CN/incomingInspectionData.json
- [ ] T083 [P] [US3] Update i18n file for Incoming Inspection Data to include review-related translations in apps/web-antd/src/locales/langs/en-US/incomingInspectionData.json
- [ ] T084 [P] [US3] Update i18n file for OEE Achievement Rate to include review-related translations in apps/web-antd/src/locales/langs/zh-CN/oeeAchievementRate.json
- [ ] T085 [P] [US3] Update i18n file for OEE Achievement Rate to include review-related translations in apps/web-antd/src/locales/langs/en-US/oeeAchievementRate.json
- [ ] T086 [P] [US3] Update i18n file for Purchase Order Risk Confirmation to include review-related translations in apps/web-antd/src/locales/langs/zh-CN/purchaseOrderRisk.json
- [ ] T087 [P] [US3] Update i18n file for Purchase Order Risk Confirmation to include review-related translations in apps/web-antd/src/locales/langs/en-US/purchaseOrderRisk.json
- [ ] T088 [US3] Verify i18n files for M+6 Month Material Requirement Plan and Daily Material Requirement Plan (may already exist from US2)

#### Manual Review View Components (7 Additional Modules)

- [x] T089 [P] [US3] Create Manual Review view for Product First Pass Rate in apps/web-antd/src/views/product-first-pass-rate/reviews/index.vue (using same table structure and search form as audits page, with Edit button in operation column, JsonEditor drawer interaction, using getReviewsApi from api/common/reviews.ts)
- [ ] T090 [P] [US3] Create Manual Review view for Station First Pass Rate in apps/web-antd/src/views/station-first-pass-rate/reviews/index.vue (using same table structure and search form as audits page, with Edit button in operation column, JsonEditor drawer interaction, using getReviewsApi from api/common/reviews.ts)
- [ ] T091 [P] [US3] Create Manual Review view for Incoming Inspection Data in apps/web-antd/src/views/incoming-inspection-data/reviews/index.vue (using same table structure and search form as audits page, with Edit button in operation column, JsonEditor drawer interaction, using getReviewsApi from api/common/reviews.ts)
- [ ] T092 [P] [US3] Create Manual Review view for OEE Achievement Rate in apps/web-antd/src/views/oee-achievement-rate/reviews/index.vue (using same table structure and search form as audits page, with Edit button in operation column, JsonEditor drawer interaction, using getReviewsApi from api/common/reviews.ts)
- [ ] T093 [P] [US3] Create Manual Review view for Purchase Order Risk Confirmation in apps/web-antd/src/views/purchase-order-risk/reviews/index.vue (using same table structure and search form as audits page, with Edit button in operation column, JsonEditor drawer interaction, using getReviewsApi from api/common/reviews.ts)
- [ ] T094 [US3] Verify Manual Review views for M+6 Month Material Requirement Plan and Daily Material Requirement Plan (may already exist from US2, but need to verify they match audits page structure)

#### Submit Review Implementation (7 Additional Modules)

- [x] T095 [P] [US3] Implement submit functionality in Product First Pass Rate Manual Review view in apps/web-antd/src/views/product-first-pass-rate/reviews/index.vue
- [ ] T096 [P] [US3] Implement submit functionality in Station First Pass Rate Manual Review view in apps/web-antd/src/views/station-first-pass-rate/reviews/index.vue
- [ ] T097 [P] [US3] Implement submit functionality in Incoming Inspection Data Manual Review view in apps/web-antd/src/views/incoming-inspection-data/reviews/index.vue
- [ ] T098 [P] [US3] Implement submit functionality in OEE Achievement Rate Manual Review view in apps/web-antd/src/views/oee-achievement-rate/reviews/index.vue
- [ ] T099 [P] [US3] Implement submit functionality in Purchase Order Risk Confirmation Manual Review view in apps/web-antd/src/views/purchase-order-risk/reviews/index.vue
- [ ] T100 [US3] Verify submit functionality for M+6 Month Material Requirement Plan and Daily Material Requirement Plan (may already exist from US2)

**Checkpoint**: At this point, User Story 3 should work independently. All 7 additional modules should have Manual Review pages that use the same table structure and search form as audits pages, with Edit button in operation column, JsonEditor drawer interaction (same as "View JSON"), and submit functionality via the shared submit API with entire payload object as request body.

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories and ensure consistency across all modules

- [ ] T049 [P] Verify all modules follow the same interaction patterns as other existing data modules
- [ ] T050 [P] Verify all routes are properly registered and accessible in apps/web-antd/src/router/routes/index.ts
- [ ] T051 [P] Test Review Log pages for filter functionality (user, status, time range) across all modules
- [ ] T052 [P] Test Manual Review pages for edit and submit functionality across all modules
- [ ] T053 [P] Verify "approved" status prevents editing across all modules
- [ ] T054 [P] Test payload.list editing in both JSON editor and table views (for core modules)
- [ ] T055 [P] Verify synchronization between JSON editor and table views works correctly (for all modules)
- [ ] T056 [P] Test adding, editing, and deleting rows in table view (when applicable)
- [ ] T057 [P] Test internationalization (zh-CN and en-US) for all modules
- [ ] T058 [P] Verify mobile responsive layout for all pages (Review Log + Manual Review for all modules)
- [ ] T059 [P] Verify JSON validation catches invalid JSON before submission
- [ ] T060 [P] Verify error handling and loading indicators work correctly
- [ ] T061 [P] Verify all API endpoints use correct module identifiers for all modules
- [ ] T062 [P] Verify all route paths match specifications for all modules
- [ ] T063 [P] Verify submit API sends entire payload object (not wrapped in container object) for all modules
- [ ] T064 [P] Test edge cases: null/undefined payload/payload.list, empty array, invalid JSON structure
- [ ] T065 [P] Verify table view handles large arrays (up to 1000 items) without performance issues
- [ ] T101 [P] Verify all 7 additional modules' Manual Review pages use same table structure and search form as audits pages
- [ ] T102 [P] Verify Edit button interaction matches "View JSON" interaction in audits pages for all 7 additional modules
- [ ] T103 [P] Test payload editing in both JSON editor and table views for all 7 additional modules
- [ ] T104 [P] Verify JsonEditor drawer displays payload in both JSON and table forms for all 7 additional modules

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Story 1 (Phase 3)**: Depends on Foundational phase completion
- **User Story 2 (Phase 4)**: Depends on Foundational phase completion. Can start in parallel with US1 after foundational, but typically implemented after US1 for logical flow. Also depends on JsonEditor enhancements (T031-T033)
- **User Story 3 (Phase 6)**: Depends on Foundational phase completion. Can start after US1 and US2 are complete, or in parallel if resources allow. Uses existing JsonEditor component and submit API.
- **Polish (Phase 5)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories. Both modules can be implemented in parallel.
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - Uses shared submit API and JsonEditor component. Both modules can be implemented in parallel after JsonEditor enhancements are complete.
- **User Story 3 (P2)**: Can start after Foundational (Phase 2) - Uses existing JsonEditor component and shared submit API. All 7 modules can be implemented in parallel. Can start after US1 and US2 are complete, or in parallel if resources allow.

### Within Each User Story

- Route configuration before views
- API types before API implementations
- API implementations before views
- i18n files can be created in parallel with other tasks
- Both core modules can be implemented in parallel within each phase
- All 7 additional modules can be implemented in parallel within Phase 6
- JsonEditor enhancements (T031-T033) should be completed before Manual Review views for core modules (T044-T045)
- JsonEditor component is already available for User Story 3 (no enhancements needed)

### Parallel Opportunities

- All Setup tasks can run in parallel
- All Foundational tasks can run in parallel (within Phase 2)
- Once Foundational phase completes, both modules for User Story 1 can be implemented in parallel
- Both modules for User Story 2 can be implemented in parallel (after JsonEditor enhancements)
- All 7 modules for User Story 3 can be implemented in parallel (after JsonEditor component is ready)
- Within each module, route, API, i18n, and view tasks can be done in parallel by different developers
- Different modules can be worked on in parallel by different team members

---

## Parallel Example: User Story 1

```bash
# Launch both route configurations in parallel:
Task: "Create route configuration for supplierConMmrp"
Task: "Create route configuration for supplierConDate"

# Launch both API types in parallel:
Task: "Create types file for supplierConMmrp"
Task: "Create types file for supplierConDate"

# Launch both audits APIs in parallel:
Task: "Create audits API for supplierConMmrp"
Task: "Create audits API for supplierConDate"

# Launch both Review Log views in parallel:
Task: "Create Review Log view for supplierConMmrp"
Task: "Create Review Log view for supplierConDate"
```

---

## Parallel Example: User Story 2

```bash
# After JsonEditor enhancements complete, launch both reviews APIs in parallel:
Task: "Create reviews API for supplierConMmrp"
Task: "Create reviews API for supplierConDate"

# Launch both Manual Review views in parallel:
Task: "Create Manual Review view for supplierConMmrp"
Task: "Create Manual Review view for supplierConDate"
```

---

## Parallel Example: User Story 3

```bash
# Launch all 7 reviews APIs in parallel:
Task: "Create reviews API for Product First Pass Rate"
Task: "Create reviews API for Station First Pass Rate"
Task: "Create reviews API for Incoming Inspection Data"
Task: "Create reviews API for OEE Achievement Rate"
Task: "Create reviews API for Purchase Order Risk Confirmation"
# Note: M+6 and Daily Material Requirement Plan may already exist from US2

# Launch all 7 Manual Review views in parallel:
Task: "Create Manual Review view for Product First Pass Rate"
Task: "Create Manual Review view for Station First Pass Rate"
Task: "Create Manual Review view for Incoming Inspection Data"
Task: "Create Manual Review view for OEE Achievement Rate"
Task: "Create Manual Review view for Purchase Order Risk Confirmation"
# Note: M+6 and Daily Material Requirement Plan may already exist from US2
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
3. Enhance JsonEditor for editing → Test independently
4. Add User Story 2 → Test independently → Deploy/Demo
5. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1 for supplierConMmrp
   - Developer B: User Story 1 for supplierConDate
3. Once User Story 1 is complete:
   - Developer A: JsonEditor enhancements
   - Developer B: Prepare for User Story 2
4. Once JsonEditor enhancements are done:
   - Developer A: User Story 2 for supplierConMmrp
   - Developer B: User Story 2 for supplierConDate
5. Once User Story 2 is complete:
   - Developer A: User Story 3 for Product First Pass Rate, Station First Pass Rate, Incoming Inspection Data
   - Developer B: User Story 3 for OEE Achievement Rate, Purchase Order Risk Confirmation
   - Developer C: Verify M+6 and Daily Material Requirement Plan (may already exist from US2)
6. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- JsonEditor component must support editable table view before Manual Review pages can be implemented
- Payload.list editing requires synchronization between JSON editor and table views
- Submit API must send entire payload object (not wrapped in container object)
- Both modules follow the same patterns as existing modules (spec 005-additional-data-modules)
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence

---

## Task Summary

- **Total Tasks**: 96 (updated to reflect unified common API approach)
- **User Story 1 Tasks**: 15 (T016-T030)
- **User Story 2 Tasks**: 18 (T031-T048)
- **User Story 3 Tasks**: 27 (T066-T100, reduced from 35 - removed module-specific API file tasks, using unified getReviewsApi)
- **Setup Tasks**: 8 (T001-T008)
- **Foundational Tasks**: 7 (T009-T015, includes getReviewsApi in common API)
- **Polish Tasks**: 21 (T049-T065, T101-T104)
- **Parallel Opportunities**: High - all modules can be implemented in parallel at each phase
- **MVP Scope**: User Story 1 (Review Log pages for core modules)
- **Independent Test Criteria**:
  - US1: Access Review Log menus, view data table, apply filters
  - US2: Access Manual Review menus, edit payload.list (JSON/table), submit corrected data
  - US3: Access Manual Review menus for 7 additional modules, edit payload (JSON/table), submit corrected data
- **Key Change**: User Story 3 now uses unified `getReviewsApi` from `api/common/reviews.ts` instead of module-specific API files
