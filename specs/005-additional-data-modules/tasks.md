---
description: 'Task list for Additional MES Data Modules implementation'
---

# Tasks: Additional MES Data Modules

**Input**: Design documents from `/specs/005-additional-data-modules/` **Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Tests are not explicitly requested in the specification. Focus on implementation tasks.

**Organization**: Tasks are organized by user story to enable independent implementation and testing of each story. All 8 modules follow the same pattern and can be implemented in parallel.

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

## Module List

1. BOM Master Data - route: `sqe_supplier_bom`, API: `supplierBom`
2. Incoming Inspection Data - route: `pro_material_stock`, API: `supplierProMaterialStock`
3. Process Route - route: `supplier_pro_process_sub`, API: `supplierProProcess`
4. Station First Pass Rate - route: `supplier_pro_station_first_passyield`, API: `supplierProStationFirstPassyield`
5. OEE Time Details - route: `supplier_pro_oee_time_details`, API: `supplierProOeeTimeDetails`
6. Process Equipment - route: `supplier_pro_process_equipment`, API: `supplierProProcessEquipment`
7. Product First Pass Rate - route: `supplier_pro_first_passyield`, API: `supplierProFirstPassyield`
8. OEE Achievement Rate - route: `supplier_pro_oee_achievement_rate`, API: `supplierProOeeAchievementRate`

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Create directory structure for all 8 modules in apps/web-antd/src/views/
- [x] T002 Create directory structure for all 8 modules in apps/web-antd/src/api/
- [x] T003 Create directory structure for all 8 modules in apps/web-antd/src/locales/langs/zh-CN/
- [x] T004 Create directory structure for all 8 modules in apps/web-antd/src/locales/langs/en-US/

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T005 Verify Material Master Data module implementation exists for reference in apps/web-antd/src/views/material-master-data/
- [x] T006 Verify shared submit API function exists (submitReviewApi) in apps/web-antd/src/api/material-master-data/reviews.ts
- [x] T007 Verify getUsersApi exists for user filter in apps/web-antd/src/api/
- [x] T008 Verify JsonEditor component exists in apps/web-antd/src/components/json-editor/
- [x] T009 Verify useVbenVxeGrid composable is available from #/adapter/vxe-table

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Review Log for All Data Modules (Priority: P1) 🎯 MVP

**Goal**: Implement Review Log pages for all 8 data modules, allowing users to view and filter complete history of data submissions from MES system across all business domains.

**Independent Test**: Can be fully tested by accessing any of the 8 module Review Log menus, viewing the data table, and applying filters. Each module's Review Log page should work independently.

### Implementation for User Story 1

#### Route Configuration (All 8 Modules)

- [x] T010 [P] [US1] Create route configuration for BOM Master Data in apps/web-antd/src/router/routes/modules/bom-master-data.ts
- [x] T011 [P] [US1] Create route configuration for Incoming Inspection Data in apps/web-antd/src/router/routes/modules/incoming-inspection-data.ts
- [x] T012 [P] [US1] Create route configuration for Process Route in apps/web-antd/src/router/routes/modules/process-route.ts
- [x] T013 [P] [US1] Create route configuration for Station First Pass Rate in apps/web-antd/src/router/routes/modules/station-first-pass-rate.ts
- [x] T014 [P] [US1] Create route configuration for OEE Time Details in apps/web-antd/src/router/routes/modules/oee-time-details.ts
- [x] T015 [P] [US1] Create route configuration for Process Equipment in apps/web-antd/src/router/routes/modules/process-equipment.ts
- [x] T016 [P] [US1] Create route configuration for Product First Pass Rate in apps/web-antd/src/router/routes/modules/product-first-pass-rate.ts
- [x] T017 [P] [US1] Create route configuration for OEE Achievement Rate in apps/web-antd/src/router/routes/modules/oee-achievement-rate.ts
- [x] T018 [US1] Register all 8 route modules in apps/web-antd/src/router/routes/index.ts (auto-loaded via glob pattern)

#### API Types and Interfaces (All 8 Modules)

- [x] T019 [P] [US1] Create types file for BOM Master Data in apps/web-antd/src/api/bom-master-data/types.ts
- [x] T020 [P] [US1] Create types file for Incoming Inspection Data in apps/web-antd/src/api/incoming-inspection-data/types.ts
- [x] T021 [P] [US1] Create types file for Process Route in apps/web-antd/src/api/process-route/types.ts
- [x] T022 [P] [US1] Create types file for Station First Pass Rate in apps/web-antd/src/api/station-first-pass-rate/types.ts
- [x] T023 [P] [US1] Create types file for OEE Time Details in apps/web-antd/src/api/oee-time-details/types.ts
- [x] T024 [P] [US1] Create types file for Process Equipment in apps/web-antd/src/api/process-equipment/types.ts
- [x] T025 [P] [US1] Create types file for Product First Pass Rate in apps/web-antd/src/api/product-first-pass-rate/types.ts
- [x] T026 [P] [US1] Create types file for OEE Achievement Rate in apps/web-antd/src/api/oee-achievement-rate/types.ts

#### API Audits Endpoints (All 8 Modules)

- [x] T027 [P] [US1] Create audits API for BOM Master Data in apps/web-antd/src/api/bom-master-data/audits.ts
- [x] T028 [P] [US1] Create audits API for Incoming Inspection Data in apps/web-antd/src/api/incoming-inspection-data/audits.ts
- [x] T029 [P] [US1] Create audits API for Process Route in apps/web-antd/src/api/process-route/audits.ts
- [x] T030 [P] [US1] Create audits API for Station First Pass Rate in apps/web-antd/src/api/station-first-pass-rate/audits.ts
- [x] T031 [P] [US1] Create audits API for OEE Time Details in apps/web-antd/src/api/oee-time-details/audits.ts
- [x] T032 [P] [US1] Create audits API for Process Equipment in apps/web-antd/src/api/process-equipment/audits.ts
- [x] T033 [P] [US1] Create audits API for Product First Pass Rate in apps/web-antd/src/api/product-first-pass-rate/audits.ts
- [x] T034 [P] [US1] Create audits API for OEE Achievement Rate in apps/web-antd/src/api/oee-achievement-rate/audits.ts

#### API Index Files (All 8 Modules)

- [x] T035 [P] [US1] Create API index file for BOM Master Data in apps/web-antd/src/api/bom-master-data/index.ts
- [x] T036 [P] [US1] Create API index file for Incoming Inspection Data in apps/web-antd/src/api/incoming-inspection-data/index.ts
- [x] T037 [P] [US1] Create API index file for Process Route in apps/web-antd/src/api/process-route/index.ts
- [x] T038 [P] [US1] Create API index file for Station First Pass Rate in apps/web-antd/src/api/station-first-pass-rate/index.ts
- [x] T039 [P] [US1] Create API index file for OEE Time Details in apps/web-antd/src/api/oee-time-details/index.ts
- [x] T040 [P] [US1] Create API index file for Process Equipment in apps/web-antd/src/api/process-equipment/index.ts
- [x] T041 [P] [US1] Create API index file for Product First Pass Rate in apps/web-antd/src/api/product-first-pass-rate/index.ts
- [x] T042 [P] [US1] Create API index file for OEE Achievement Rate in apps/web-antd/src/api/oee-achievement-rate/index.ts

#### Internationalization Files - Chinese (All 8 Modules)

- [x] T043 [P] [US1] Create Chinese i18n file for BOM Master Data in apps/web-antd/src/locales/langs/zh-CN/bomMasterData.json
- [x] T044 [P] [US1] Create Chinese i18n file for Incoming Inspection Data in apps/web-antd/src/locales/langs/zh-CN/incomingInspectionData.json
- [x] T045 [P] [US1] Create Chinese i18n file for Process Route in apps/web-antd/src/locales/langs/zh-CN/processRoute.json
- [x] T046 [P] [US1] Create Chinese i18n file for Station First Pass Rate in apps/web-antd/src/locales/langs/zh-CN/stationFirstPassRate.json
- [x] T047 [P] [US1] Create Chinese i18n file for OEE Time Details in apps/web-antd/src/locales/langs/zh-CN/oeeTimeDetails.json
- [x] T048 [P] [US1] Create Chinese i18n file for Process Equipment in apps/web-antd/src/locales/langs/zh-CN/processEquipment.json
- [x] T049 [P] [US1] Create Chinese i18n file for Product First Pass Rate in apps/web-antd/src/locales/langs/zh-CN/productFirstPassRate.json
- [x] T050 [P] [US1] Create Chinese i18n file for OEE Achievement Rate in apps/web-antd/src/locales/langs/zh-CN/oeeAchievementRate.json

#### Internationalization Files - English (All 8 Modules)

- [x] T051 [P] [US1] Create English i18n file for BOM Master Data in apps/web-antd/src/locales/langs/en-US/bomMasterData.json
- [x] T052 [P] [US1] Create English i18n file for Incoming Inspection Data in apps/web-antd/src/locales/langs/en-US/incomingInspectionData.json
- [x] T053 [P] [US1] Create English i18n file for Process Route in apps/web-antd/src/locales/langs/en-US/processRoute.json
- [x] T054 [P] [US1] Create English i18n file for Station First Pass Rate in apps/web-antd/src/locales/langs/en-US/stationFirstPassRate.json
- [x] T055 [P] [US1] Create English i18n file for OEE Time Details in apps/web-antd/src/locales/langs/en-US/oeeTimeDetails.json
- [x] T056 [P] [US1] Create English i18n file for Process Equipment in apps/web-antd/src/locales/langs/en-US/processEquipment.json
- [x] T057 [P] [US1] Create English i18n file for Product First Pass Rate in apps/web-antd/src/locales/langs/en-US/productFirstPassRate.json
- [x] T058 [P] [US1] Create English i18n file for OEE Achievement Rate in apps/web-antd/src/locales/langs/en-US/oeeAchievementRate.json

#### Review Log View Components (All 8 Modules)

- [x] T059 [P] [US1] Create Review Log view for BOM Master Data in apps/web-antd/src/views/bom-master-data/audits/index.vue
- [x] T060 [P] [US1] Create Review Log view for Incoming Inspection Data in apps/web-antd/src/views/incoming-inspection-data/audits/index.vue
- [x] T061 [P] [US1] Create Review Log view for Process Route in apps/web-antd/src/views/process-route/audits/index.vue
- [x] T062 [P] [US1] Create Review Log view for Station First Pass Rate in apps/web-antd/src/views/station-first-pass-rate/audits/index.vue
- [x] T063 [P] [US1] Create Review Log view for OEE Time Details in apps/web-antd/src/views/oee-time-details/audits/index.vue
- [x] T064 [P] [US1] Create Review Log view for Process Equipment in apps/web-antd/src/views/process-equipment/audits/index.vue
- [x] T065 [P] [US1] Create Review Log view for Product First Pass Rate in apps/web-antd/src/views/product-first-pass-rate/audits/index.vue
- [x] T066 [P] [US1] Create Review Log view for OEE Achievement Rate in apps/web-antd/src/views/oee-achievement-rate/audits/index.vue

**Checkpoint**: At this point, User Story 1 should be fully functional. All 8 modules should have Review Log pages that can be accessed, display data from MES, support filtering (user, status, time range), and display data in the selected language.

---

## Phase 4: User Story 2 - Manual Review for All Data Modules (Priority: P2)

**Goal**: Implement Manual Review pages for all 8 data modules, allowing users to review and correct invalid data from MES before pushing it to downstream systems. Users can edit original_payload in a JSON editor and submit corrected data.

**Independent Test**: Can be fully tested by accessing any of the 8 module Manual Review menus, viewing invalid data records, modifying data fields, and submitting corrected data. Each module's Manual Review page should work independently.

### Implementation for User Story 2

#### API Reviews Endpoints (All 8 Modules)

- [ ] T067 [P] [US2] Create reviews API for BOM Master Data in apps/web-antd/src/api/bom-master-data/reviews.ts
- [ ] T068 [P] [US2] Create reviews API for Incoming Inspection Data in apps/web-antd/src/api/incoming-inspection-data/reviews.ts
- [ ] T069 [P] [US2] Create reviews API for Process Route in apps/web-antd/src/api/process-route/reviews.ts
- [ ] T070 [P] [US2] Create reviews API for Station First Pass Rate in apps/web-antd/src/api/station-first-pass-rate/reviews.ts
- [ ] T071 [P] [US2] Create reviews API for OEE Time Details in apps/web-antd/src/api/oee-time-details/reviews.ts
- [ ] T072 [P] [US2] Create reviews API for Process Equipment in apps/web-antd/src/api/process-equipment/reviews.ts
- [ ] T073 [P] [US2] Create reviews API for Product First Pass Rate in apps/web-antd/src/api/product-first-pass-rate/reviews.ts
- [ ] T074 [P] [US2] Create reviews API for OEE Achievement Rate in apps/web-antd/src/api/oee-achievement-rate/reviews.ts

#### Update API Index Files (All 8 Modules)

- [ ] T075 [P] [US2] Update API index file for BOM Master Data to export reviews in apps/web-antd/src/api/bom-master-data/index.ts
- [ ] T076 [P] [US2] Update API index file for Incoming Inspection Data to export reviews in apps/web-antd/src/api/incoming-inspection-data/index.ts
- [ ] T077 [P] [US2] Update API index file for Process Route to export reviews in apps/web-antd/src/api/process-route/index.ts
- [ ] T078 [P] [US2] Update API index file for Station First Pass Rate to export reviews in apps/web-antd/src/api/station-first-pass-rate/index.ts
- [ ] T079 [P] [US2] Update API index file for OEE Time Details to export reviews in apps/web-antd/src/api/oee-time-details/index.ts
- [ ] T080 [P] [US2] Update API index file for Process Equipment to export reviews in apps/web-antd/src/api/process-equipment/index.ts
- [ ] T081 [P] [US2] Update API index file for Product First Pass Rate to export reviews in apps/web-antd/src/api/product-first-pass-rate/index.ts
- [ ] T082 [P] [US2] Update API index file for OEE Achievement Rate to export reviews in apps/web-antd/src/api/oee-achievement-rate/index.ts

#### Manual Review View Components (All 8 Modules)

- [ ] T083 [P] [US2] Create Manual Review view for BOM Master Data in apps/web-antd/src/views/bom-master-data/reviews/index.vue
- [ ] T084 [P] [US2] Create Manual Review view for Incoming Inspection Data in apps/web-antd/src/views/incoming-inspection-data/reviews/index.vue
- [ ] T085 [P] [US2] Create Manual Review view for Process Route in apps/web-antd/src/views/process-route/reviews/index.vue
- [ ] T086 [P] [US2] Create Manual Review view for Station First Pass Rate in apps/web-antd/src/views/station-first-pass-rate/reviews/index.vue
- [ ] T087 [P] [US2] Create Manual Review view for OEE Time Details in apps/web-antd/src/views/oee-time-details/reviews/index.vue
- [ ] T088 [P] [US2] Create Manual Review view for Process Equipment in apps/web-antd/src/views/process-equipment/reviews/index.vue
- [ ] T089 [P] [US2] Create Manual Review view for Product First Pass Rate in apps/web-antd/src/views/product-first-pass-rate/reviews/index.vue
- [ ] T090 [P] [US2] Create Manual Review view for OEE Achievement Rate in apps/web-antd/src/views/oee-achievement-rate/reviews/index.vue

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently. All 8 modules should have both Review Log and Manual Review pages. Manual Review pages should support editing original_payload, disabling Edit button for "approved" status records, and submitting corrected data via the shared submit API.

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories and ensure consistency across all 8 modules

- [ ] T091 [P] Verify all 8 modules follow the same interaction patterns as Material Master Data module
- [ ] T092 [P] Verify all routes are properly registered and accessible in apps/web-antd/src/router/routes/index.ts
- [ ] T093 [P] Test all 8 Review Log pages for filter functionality (user, status, time range)
- [ ] T094 [P] Test all 8 Manual Review pages for edit and submit functionality
- [ ] T095 [P] Verify "approved" status prevents editing across all 8 modules
- [ ] T096 [P] Test internationalization (zh-CN and en-US) for all 8 modules
- [ ] T097 [P] Verify mobile responsive layout for all 16 pages (8 Review Log + 8 Manual Review)
- [ ] T098 [P] Verify JSON validation catches invalid JSON before submission across all modules
- [ ] T099 [P] Verify error handling and loading indicators work correctly across all modules
- [ ] T100 [P] Verify all API endpoints use correct module identifiers (supplierBom, supplierProMaterialStock, etc.)
- [ ] T101 [P] Verify all route paths match specifications (sqe_supplier_bom, pro_material_stock, etc.)
- [ ] T102 Run quickstart.md validation to ensure implementation matches guide

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Story 1 (Phase 3)**: Depends on Foundational phase completion
- **User Story 2 (Phase 4)**: Depends on Foundational phase completion. Can start in parallel with US1 after foundational, but typically implemented after US1 for logical flow
- **Polish (Phase 5)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories. All 8 modules can be implemented in parallel.
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - Uses shared submit API but should be independently testable. All 8 modules can be implemented in parallel.

### Within Each User Story

- Route configuration before views
- API types before API implementations
- API implementations before views
- i18n files can be created in parallel with other tasks
- All 8 modules can be implemented in parallel within each phase

### Parallel Opportunities

- All Setup tasks can run in parallel
- All Foundational tasks can run in parallel (within Phase 2)
- Once Foundational phase completes, all 8 modules for User Story 1 can be implemented in parallel
- All 8 modules for User Story 2 can be implemented in parallel
- Within each module, route, API, i18n, and view tasks can be done in parallel by different developers
- Different modules can be worked on in parallel by different team members

---

## Parallel Example: User Story 1

```bash
# Launch all 8 route configurations in parallel:
Task: "Create route configuration for BOM Master Data"
Task: "Create route configuration for Incoming Inspection Data"
Task: "Create route configuration for Process Route"
Task: "Create route configuration for Station First Pass Rate"
Task: "Create route configuration for OEE Time Details"
Task: "Create route configuration for Process Equipment"
Task: "Create route configuration for Product First Pass Rate"
Task: "Create route configuration for OEE Achievement Rate"

# Launch all 8 API types in parallel:
Task: "Create types file for BOM Master Data"
Task: "Create types file for Incoming Inspection Data"
# ... (all 8 modules)

# Launch all 8 audits APIs in parallel:
Task: "Create audits API for BOM Master Data"
Task: "Create audits API for Incoming Inspection Data"
# ... (all 8 modules)

# Launch all 8 Review Log views in parallel:
Task: "Create Review Log view for BOM Master Data"
Task: "Create Review Log view for Incoming Inspection Data"
# ... (all 8 modules)
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1 (can implement 1-2 modules first as proof of concept)
4. **STOP and VALIDATE**: Test User Story 1 independently for implemented modules
5. Deploy/demo if ready
6. Continue with remaining modules or proceed to User Story 2

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 for 1-2 modules → Test independently → Deploy/Demo (MVP!)
3. Add remaining modules for User Story 1 → Test independently → Deploy/Demo
4. Add User Story 2 for 1-2 modules → Test independently → Deploy/Demo
5. Add remaining modules for User Story 2 → Test independently → Deploy/Demo
6. Polish phase → Final validation → Deploy

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: BOM Master Data (US1 + US2)
   - Developer B: Incoming Inspection Data (US1 + US2)
   - Developer C: Process Route (US1 + US2)
   - Developer D: Station First Pass Rate (US1 + US2)
   - Developer E: OEE Time Details (US1 + US2)
   - Developer F: Process Equipment (US1 + US2)
   - Developer G: Product First Pass Rate (US1 + US2)
   - Developer H: OEE Achievement Rate (US1 + US2)
3. Each developer can work on both Review Log and Manual Review for their assigned module
4. Modules complete and integrate independently

### Recommended Approach

Given 8 modules following the same pattern:

1. **Start with 1-2 modules** (e.g., BOM Master Data + Incoming Inspection Data) as proof of concept
2. **Validate pattern** - ensure it matches Material Master Data module
3. **Replicate pattern** - use the first modules as templates for remaining 6 modules
4. **Parallel implementation** - assign remaining modules to different developers
5. **Final validation** - ensure all 8 modules work consistently

---

## Notes

- [P] tasks = different files, no dependencies - can run in parallel
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- All 8 modules follow the same pattern - use Material Master Data module as reference
- Commit after each module or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
- **Key Pattern**: Copy Material Master Data module structure and replace module-specific values (route paths, API endpoints, type names, i18n keys)
