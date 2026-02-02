# Tasks: Rule-Based Review System for Data Modules

**Input**: Design documents from `/specs/006-rule-based-review-modules/` **Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Tests are OPTIONAL and not included in this task list. Add test tasks if explicitly requested.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Web app**: `apps/web-antd/src/` for all business logic
- All paths shown below use absolute paths from repository root

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure verification

- [x] T001 Verify existing infrastructure (Vben components, useVbenVxeGrid, JsonEditor, VbenDrawer, VbenForm) are available
- [x] T002 [P] Verify internationalization infrastructure is set up in apps/web-antd/src/locales/
- [x] T003 [P] Verify API request client is configured in apps/web-antd/src/api/request.ts
- [x] T004 [P] Review existing Material Master Data module implementation in apps/web-antd/src/views/material-master-data/audits/index.vue for pattern reference

**Checkpoint**: Infrastructure verified - ready to proceed with implementation

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T005 Create shared type definitions for ReviewLogRecord in apps/web-antd/src/api/core/types.ts (already exists in common/types.ts)
- [x] T006 [P] Create shared type definitions for FilterCriteria in apps/web-antd/src/api/core/types.ts (already exists in common/types.ts)
- [x] T007 [P] Create shared type definitions for ApiTableResponse in apps/web-antd/src/api/core/types.ts (already exists in common/types.ts)
- [x] T008 Verify getUsersApi function exists in apps/web-antd/src/api/core/user.ts or create if missing
- [x] T009 [P] Create shared constants file for status options in apps/web-antd/src/api/core/constants.ts

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - View Review Logs for All Data Modules (Priority: P1) 🎯 MVP

**Goal**: Users can view and filter review logs (audit history) for all data modules, including both existing modules and 7 new modules. All modules are accessible as first-level menu items that directly display review logs, eliminating the need for separate Manual Review pages.

**Independent Test**: Can be fully tested by accessing any module's first-level menu item, viewing the review log table with all records, and applying filters (user, status, time range). Delivers value by providing unified access to all review logs across all modules.

### Implementation for User Story 1

#### Part A: New Module Routes (7 modules)

- [x] T010 [P] [US1] Create route configuration for Personnel Qualification Information in apps/web-antd/src/router/routes/modules/personnel-qualification.ts
- [x] T011 [P] [US1] Create route configuration for Attachment Data in apps/web-antd/src/router/routes/modules/attachment-data.ts
- [x] T012 [P] [US1] Create route configuration for Supplier Basic Information in apps/web-antd/src/router/routes/modules/supplier-basic-info.ts
- [x] T013 [P] [US1] Create route configuration for Process Control Quality Data in apps/web-antd/src/router/routes/modules/process-control-quality.ts
- [x] T014 [P] [US1] Create route configuration for Production Scheduling Data in apps/web-antd/src/router/routes/modules/production-scheduling.ts
- [x] T015 [P] [US1] Create route configuration for Defect Business Data in apps/web-antd/src/router/routes/modules/defect-business-data.ts
- [x] T016 [P] [US1] Create route configuration for Purchase Order Risk Confirmation in apps/web-antd/src/router/routes/modules/purchase-order-risk.ts

#### Part B: Update Existing Module Routes (Remove Reviews)

- [x] T017 [P] [US1] Update Material Master Data route to remove reviews child route in apps/web-antd/src/router/routes/modules/material-master-data.ts
- [x] T018 [P] [US1] Update BOM Master Data route to remove reviews child route in apps/web-antd/src/router/routes/modules/bom-master-data.ts
- [x] T019 [P] [US1] Update Incoming Inspection Data route to remove reviews child route in apps/web-antd/src/router/routes/modules/incoming-inspection-data.ts
- [x] T020 [P] [US1] Update Process Route route to remove reviews child route in apps/web-antd/src/router/routes/modules/process-route.ts
- [x] T021 [P] [US1] Update Station First Pass Rate route to remove reviews child route in apps/web-antd/src/router/routes/modules/station-first-pass-rate.ts
- [x] T022 [P] [US1] Update OEE Time Details route to remove reviews child route in apps/web-antd/src/router/routes/modules/oee-time-details.ts
- [x] T023 [P] [US1] Update Process Equipment route to remove reviews child route in apps/web-antd/src/router/routes/modules/process-equipment.ts
- [x] T024 [P] [US1] Update Product First Pass Rate route to remove reviews child route in apps/web-antd/src/router/routes/modules/product-first-pass-rate.ts
- [x] T025 [P] [US1] Update OEE Achievement Rate route to remove reviews child route in apps/web-antd/src/router/routes/modules/oee-achievement-rate.ts
- [x] T026 [P] [US1] Update Supplier Finished Product Inventory Data route to remove reviews child route in apps/web-antd/src/router/routes/modules/supplier-sinv-data.ts

#### Part C: New Module API Functions (7 modules)

- [x] T027 [P] [US1] Create API functions for Personnel Qualification Information in apps/web-antd/src/api/personnel-qualification/audits.ts
- [x] T028 [P] [US1] Create API functions for Attachment Data in apps/web-antd/src/api/attachment-data/audits.ts
- [x] T029 [P] [US1] Create API functions for Supplier Basic Information in apps/web-antd/src/api/supplier-basic-info/audits.ts
- [x] T030 [P] [US1] Create API functions for Process Control Quality Data in apps/web-antd/src/api/process-control-quality/audits.ts
- [x] T031 [P] [US1] Create API functions for Production Scheduling Data in apps/web-antd/src/api/production-scheduling/audits.ts
- [x] T032 [P] [US1] Create API functions for Defect Business Data in apps/web-antd/src/api/defect-business-data/audits.ts
- [x] T033 [P] [US1] Create API functions for Purchase Order Risk Confirmation in apps/web-antd/src/api/purchase-order-risk/audits.ts

#### Part D: New Module Type Definitions (7 modules)

- [x] T034 [P] [US1] Create type definitions for Personnel Qualification Information in apps/web-antd/src/api/personnel-qualification/types.ts
- [x] T035 [P] [US1] Create type definitions for Attachment Data in apps/web-antd/src/api/attachment-data/types.ts
- [x] T036 [P] [US1] Create type definitions for Supplier Basic Information in apps/web-antd/src/api/supplier-basic-info/types.ts
- [x] T037 [P] [US1] Create type definitions for Process Control Quality Data in apps/web-antd/src/api/process-control-quality/types.ts
- [x] T038 [P] [US1] Create type definitions for Production Scheduling Data in apps/web-antd/src/api/production-scheduling/types.ts
- [x] T039 [P] [US1] Create type definitions for Defect Business Data in apps/web-antd/src/api/defect-business-data/types.ts
- [x] T040 [P] [US1] Create type definitions for Purchase Order Risk Confirmation in apps/web-antd/src/api/purchase-order-risk/types.ts

#### Part E: New Module Constants (7 modules)

- [x] T041 [P] [US1] Create constants file for Personnel Qualification Information in apps/web-antd/src/api/personnel-qualification/constants.ts
- [x] T042 [P] [US1] Create constants file for Attachment Data in apps/web-antd/src/api/attachment-data/constants.ts
- [x] T043 [P] [US1] Create constants file for Supplier Basic Information in apps/web-antd/src/api/supplier-basic-info/constants.ts
- [x] T044 [P] [US1] Create constants file for Process Control Quality Data in apps/web-antd/src/api/process-control-quality/constants.ts
- [x] T045 [P] [US1] Create constants file for Production Scheduling Data in apps/web-antd/src/api/production-scheduling/constants.ts
- [x] T046 [P] [US1] Create constants file for Defect Business Data in apps/web-antd/src/api/defect-business-data/constants.ts
- [x] T047 [P] [US1] Create constants file for Purchase Order Risk Confirmation in apps/web-antd/src/api/purchase-order-risk/constants.ts

#### Part F: New Module Review Log Pages (7 modules)

- [x] T048 [US1] Create review log page for Personnel Qualification Information in apps/web-antd/src/views/personnel-qualification/audits/index.vue
- [x] T049 [US1] Create review log page for Attachment Data in apps/web-antd/src/views/attachment-data/audits/index.vue
- [x] T050 [US1] Create review log page for Supplier Basic Information in apps/web-antd/src/views/supplier-basic-info/audits/index.vue
- [x] T051 [US1] Create review log page for Process Control Quality Data in apps/web-antd/src/views/process-control-quality/audits/index.vue
- [x] T052 [US1] Create review log page for Production Scheduling Data in apps/web-antd/src/views/production-scheduling/audits/index.vue
- [x] T053 [US1] Create review log page for Defect Business Data in apps/web-antd/src/views/defect-business-data/audits/index.vue
- [x] T054 [US1] Create review log page for Purchase Order Risk Confirmation in apps/web-antd/src/views/purchase-order-risk/audits/index.vue

#### Part G: Remove Manual Review Pages from Existing Modules

- [x] T055 [P] [US1] Delete Manual Review page for Material Master Data in apps/web-antd/src/views/material-master-data/reviews/index.vue
- [x] T056 [P] [US1] Delete Manual Review API for Material Master Data in apps/web-antd/src/api/material-master-data/reviews.ts
- [x] T057 [P] [US1] Delete Manual Review page for BOM Master Data in apps/web-antd/src/views/bom-master-data/reviews/index.vue
- [x] T058 [P] [US1] Delete Manual Review API for BOM Master Data in apps/web-antd/src/api/bom-master-data/reviews.ts
- [x] T059 [P] [US1] Delete Manual Review page for Incoming Inspection Data in apps/web-antd/src/views/incoming-inspection-data/reviews/index.vue
- [x] T060 [P] [US1] Delete Manual Review API for Incoming Inspection Data in apps/web-antd/src/api/incoming-inspection-data/reviews.ts
- [x] T061 [P] [US1] Delete Manual Review page for Process Route in apps/web-antd/src/views/process-route/reviews/index.vue
- [x] T062 [P] [US1] Delete Manual Review API for Process Route in apps/web-antd/src/api/process-route/reviews.ts
- [x] T063 [P] [US1] Delete Manual Review page for Station First Pass Rate in apps/web-antd/src/views/station-first-pass-rate/reviews/index.vue
- [x] T064 [P] [US1] Delete Manual Review API for Station First Pass Rate in apps/web-antd/src/api/station-first-pass-rate/reviews.ts
- [x] T065 [P] [US1] Delete Manual Review page for OEE Time Details in apps/web-antd/src/views/oee-time-details/reviews/index.vue
- [x] T066 [P] [US1] Delete Manual Review API for OEE Time Details in apps/web-antd/src/api/oee-time-details/reviews.ts
- [x] T067 [P] [US1] Delete Manual Review page for Process Equipment in apps/web-antd/src/views/process-equipment/reviews/index.vue
- [x] T068 [P] [US1] Delete Manual Review API for Process Equipment in apps/web-antd/src/api/process-equipment/reviews.ts
- [x] T069 [P] [US1] Delete Manual Review page for Product First Pass Rate in apps/web-antd/src/views/product-first-pass-rate/reviews/index.vue
- [x] T070 [P] [US1] Delete Manual Review API for Product First Pass Rate in apps/web-antd/src/api/product-first-pass-rate/reviews.ts
- [x] T071 [P] [US1] Delete Manual Review page for OEE Achievement Rate in apps/web-antd/src/views/oee-achievement-rate/reviews/index.vue
- [x] T072 [P] [US1] Delete Manual Review API for OEE Achievement Rate in apps/web-antd/src/api/oee-achievement-rate/reviews.ts
- [x] T073 [P] [US1] Delete Manual Review page for Supplier Finished Product Inventory Data in apps/web-antd/src/views/supplier-sinv-data/reviews/index.vue
- [x] T074 [P] [US1] Delete Manual Review API for Supplier Finished Product Inventory Data in apps/web-antd/src/api/supplier-sinv-data/reviews.ts

#### Part H: Internationalization for New Modules

- [x] T075 [P] [US1] Create i18n file for Personnel Qualification Information (zh-CN) in apps/web-antd/src/locales/langs/zh-CN/personnelQualification.json
- [x] T076 [P] [US1] Create i18n file for Personnel Qualification Information (en-US) in apps/web-antd/src/locales/langs/en-US/personnelQualification.json
- [x] T077 [P] [US1] Create i18n file for Attachment Data (zh-CN) in apps/web-antd/src/locales/langs/zh-CN/attachmentData.json
- [x] T078 [P] [US1] Create i18n file for Attachment Data (en-US) in apps/web-antd/src/locales/langs/en-US/attachmentData.json
- [x] T079 [P] [US1] Create i18n file for Supplier Basic Information (zh-CN) in apps/web-antd/src/locales/langs/zh-CN/supplierBasicInfo.json
- [x] T080 [P] [US1] Create i18n file for Supplier Basic Information (en-US) in apps/web-antd/src/locales/langs/en-US/supplierBasicInfo.json
- [x] T081 [P] [US1] Create i18n file for Process Control Quality Data (zh-CN) in apps/web-antd/src/locales/langs/zh-CN/processControlQuality.json
- [x] T082 [P] [US1] Create i18n file for Process Control Quality Data (en-US) in apps/web-antd/src/locales/langs/en-US/processControlQuality.json
- [x] T083 [P] [US1] Create i18n file for Production Scheduling Data (zh-CN) in apps/web-antd/src/locales/langs/zh-CN/productionScheduling.json
- [x] T084 [P] [US1] Create i18n file for Production Scheduling Data (en-US) in apps/web-antd/src/locales/langs/en-US/productionScheduling.json
- [x] T085 [P] [US1] Create i18n file for Defect Business Data (zh-CN) in apps/web-antd/src/locales/langs/zh-CN/defectBusinessData.json
- [x] T086 [P] [US1] Create i18n file for Defect Business Data (en-US) in apps/web-antd/src/locales/langs/en-US/defectBusinessData.json
- [x] T087 [P] [US1] Create i18n file for Purchase Order Risk Confirmation (zh-CN) in apps/web-antd/src/locales/langs/zh-CN/purchaseOrderRisk.json
- [x] T088 [P] [US1] Create i18n file for Purchase Order Risk Confirmation (en-US) in apps/web-antd/src/locales/langs/en-US/purchaseOrderRisk.json

#### Part I: Clean Up Unused Internationalization Fields

- [x] T089 [P] [US1] Audit and remove unused i18n keys from Material Master Data in apps/web-antd/src/locales/langs/zh-CN/materialMasterData.json
- [x] T090 [P] [US1] Audit and remove unused i18n keys from Material Master Data in apps/web-antd/src/locales/langs/en-US/materialMasterData.json
- [x] T091 [P] [US1] Audit and remove unused i18n keys from BOM Master Data in apps/web-antd/src/locales/langs/zh-CN/bomMasterData.json
- [x] T092 [P] [US1] Audit and remove unused i18n keys from BOM Master Data in apps/web-antd/src/locales/langs/en-US/bomMasterData.json
- [x] T093 [P] [US1] Audit and remove unused i18n keys from all other existing module i18n files (incoming-inspection-data, process-route, station-first-pass-rate, oee-time-details, process-equipment, product-first-pass-rate, oee-achievement-rate, supplier-sinv-data)

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently. All modules (existing and new) should have first-level menu items displaying review logs with unified search forms, table structures, and drawer interactions.

---

## Phase 4: User Story 2 - Rule-Based Review System (Priority: P2)

**Goal**: The system automatically reviews data submissions using configurable rules instead of requiring manual review. When data is submitted, the system applies matching rules based on endpoint to determine the submission status.

**Independent Test**: Can be fully tested by submitting data to any module endpoint and verifying that the system automatically applies matching rules to determine the submission status. Delivers value by automating the review process and reducing manual intervention.

**Note**: This user story is primarily backend functionality. The frontend work is already covered in User Story 1 (displaying status correctly). This phase documents the requirement but no frontend tasks are needed as the status field is already displayed in review logs.

### Implementation for User Story 2

- [x] T094 [US2] Verify review log pages correctly display rule-based status values (status field shows "success" or "failure" from rule evaluation)
- [x] T095 [US2] Verify status filter in review log pages works with rule-based status values

**Checkpoint**: At this point, User Story 2 frontend requirements are complete. Backend rule evaluation is out of scope for frontend implementation.

---

## Phase 5: User Story 3 - Rule Management for System Administrators (Priority: P2)

**Goal**: System administrators (users with system_admin role) can create, modify, and delete review rules that control how data submissions are automatically reviewed. The rule management interface is only accessible to system_admin users.

**Independent Test**: Can be fully tested by logging in as a system_admin user, accessing the rule management page, creating a new rule, modifying an existing rule (without changing endpoint), and deleting a rule. Delivers value by allowing administrators to configure automated review behavior.

### Implementation for User Story 3

#### Part A: Rule Management Route

- [x] T096 [US3] Create route configuration for Rule Management in apps/web-antd/src/router/routes/modules/modification-rules.ts with role-based access control (authority: ['sys_administrator'])

#### Part B: Rule Management API Functions

- [x] T097 [US3] Create type definitions for ModificationRule in apps/web-antd/src/api/modification-rules/types.ts
- [x] T098 [US3] Create API function to list modification rules in apps/web-antd/src/api/modification-rules/index.ts
- [x] T099 [US3] Create API function to create modification rule in apps/web-antd/src/api/modification-rules/index.ts
- [x] T100 [US3] Create API function to update modification rule in apps/web-antd/src/api/modification-rules/index.ts
- [x] T101 [US3] Create API function to delete modification rule in apps/web-antd/src/api/modification-rules/index.ts

#### Part C: Rule Management Page Component

- [x] T102 [US3] Create rule management page component in apps/web-antd/src/views/modification-rules/index.vue
- [x] T103 [US3] Implement search form in rule management page with endpoint (Select) and enabled (Switch) filters in apps/web-antd/src/views/modification-rules/index.vue
- [x] T104 [US3] Implement rule list table using useVbenVxeGrid in apps/web-antd/src/views/modification-rules/index.vue
- [x] T105 [US3] Implement create rule functionality with drawer form (endpoint Input, rules JSON Editor, enabled Switch) in apps/web-antd/src/views/modification-rules/index.vue
- [x] T106 [US3] Implement edit rule functionality with drawer form (endpoint disabled/read-only, rules JSON Editor, enabled Switch) in apps/web-antd/src/views/modification-rules/index.vue
- [x] T107 [US3] Implement delete rule functionality with confirmation dialog in apps/web-antd/src/views/modification-rules/index.vue
- [x] T108 [US3] Implement role-based access control check in rule management page (deny access for non-system_admin users) in apps/web-antd/src/views/modification-rules/index.vue

#### Part D: Rule Management Internationalization

- [x] T109 [US3] Create i18n file for Rule Management (zh-CN) in apps/web-antd/src/locales/langs/zh-CN/modificationRules.json
- [x] T110 [US3] Create i18n file for Rule Management (en-US) in apps/web-antd/src/locales/langs/en-US/modificationRules.json

#### Part E: Endpoint Options for Rule Management

- [x] T111 [US3] Create constants file with all endpoint options for rule management filter and create form in apps/web-antd/src/api/modification-rules/constants.ts
- [x] T112 [US3] Parse existing module endpoints from current API usage and include in endpoint options constant

**Checkpoint**: At this point, User Story 3 should be fully functional and testable independently. System administrators can manage rules with proper access control, and endpoint field is immutable during rule updates.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T113 [P] Verify all review log pages have consistent search form structure (user ApiSelect, status Select, time RangePicker)
- [ ] T114 [P] Verify all review log pages have consistent table structure (ID, username, status, endpoint, request data, response data, create time, update time)
- [ ] T115 [P] Verify all review log pages have consistent drawer interactions (request data shows JSON + table, response data shows JSON only)
- [ ] T116 [P] Verify all modules use first-level menu items (no nested Review Log or Manual Review sub-menus)
- [ ] T117 [P] Verify internationalization works correctly across all modules and languages
- [ ] T118 [P] Verify error handling and loading indicators work correctly in all review log pages
- [ ] T119 [P] Verify pagination works correctly for large datasets (10,000+ records) in all review log pages
- [ ] T120 [P] Run quickstart.md validation checklist
- [ ] T121 [P] Code cleanup and refactoring (remove unused imports, consolidate shared code)
- [ ] T122 [P] Performance optimization (verify lazy loading, code splitting, bundle size)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Story 1 (Phase 3)**: Depends on Foundational phase completion - Can proceed independently
- **User Story 2 (Phase 4)**: Depends on User Story 1 completion (frontend display of status) - Minimal frontend work
- **User Story 3 (Phase 5)**: Depends on Foundational phase completion - Can proceed independently after Phase 2
- **Polish (Phase 6)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after User Story 1 (needs status display) - Minimal frontend work, mostly backend
- **User Story 3 (P2)**: Can start after Foundational (Phase 2) - No dependencies on other stories, can run in parallel with US1

### Within Each User Story

- Routes before API functions
- API functions before page components
- Type definitions before API functions
- Constants before page components
- Page components before i18n (to identify needed keys)
- Core implementation before integration

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational phase completes:
  - User Story 1 tasks marked [P] can run in parallel (7 new modules can be developed simultaneously)
  - User Story 3 can start in parallel with User Story 1
- Within User Story 1:
  - All 7 new module routes (T010-T016) can run in parallel
  - All existing module route updates (T017-T026) can run in parallel
  - All new module API functions (T027-T033) can run in parallel
  - All new module type definitions (T034-T040) can run in parallel
  - All new module constants (T041-T047) can run in parallel
  - All new module review log pages (T048-T054) can run in parallel (after APIs are done)
  - All Manual Review page deletions (T055-T074) can run in parallel
  - All i18n file creations (T075-T088) can run in parallel
  - All i18n cleanup tasks (T089-T093) can run in parallel
- Within User Story 3:
  - API functions (T098-T101) can run in parallel after types (T097)
  - i18n files (T109-T110) can run in parallel
- All Polish tasks marked [P] can run in parallel

---

## Parallel Example: User Story 1

```bash
# Launch all new module routes together:
Task: "Create route configuration for Personnel Qualification Information"
Task: "Create route configuration for Attachment Data"
Task: "Create route configuration for Supplier Basic Information"
Task: "Create route configuration for Process Control Quality Data"
Task: "Create route configuration for Production Scheduling Data"
Task: "Create route configuration for Defect Business Data"
Task: "Create route configuration for Purchase Order Risk Confirmation"

# Launch all new module API functions together (after types are done):
Task: "Create API functions for Personnel Qualification Information"
Task: "Create API functions for Attachment Data"
Task: "Create API functions for Supplier Basic Information"
Task: "Create API functions for Process Control Quality Data"
Task: "Create API functions for Production Scheduling Data"
Task: "Create API functions for Defect Business Data"
Task: "Create API functions for Purchase Order Risk Confirmation"

# Launch all i18n file creations together:
Task: "Create i18n file for Personnel Qualification Information (zh-CN)"
Task: "Create i18n file for Personnel Qualification Information (en-US)"
Task: "Create i18n file for Attachment Data (zh-CN)"
Task: "Create i18n file for Attachment Data (en-US)"
# ... and so on for all 7 modules
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1 (start with 1-2 new modules as proof of concept)
4. **STOP and VALIDATE**: Test User Story 1 independently with proof of concept modules
5. Complete remaining new modules in Phase 3
6. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 (1-2 new modules) → Test independently → Deploy/Demo (MVP!)
3. Add remaining User Story 1 modules → Test independently → Deploy/Demo
4. Add User Story 3 (Rule Management) → Test independently → Deploy/Demo
5. Add User Story 2 verification → Test independently → Deploy/Demo
6. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1 (Personnel Qualification, Attachment Data, Supplier Basic Info)
   - Developer B: User Story 1 (Process Control Quality, Production Scheduling, Defect Business Data)
   - Developer C: User Story 1 (Purchase Order Risk) + Update existing modules
   - Developer D: User Story 3 (Rule Management)
3. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
- All new modules follow the same pattern as Material Master Data module
- Reference implementation: `apps/web-antd/src/views/supplier-sinv-data/audits/index.vue`
- Table column header translations for new modules will be provided later (use placeholder keys for now)

---

## Task Summary

- **Total Tasks**: 122
- **Phase 1 (Setup)**: 4 tasks
- **Phase 2 (Foundational)**: 5 tasks
- **Phase 3 (User Story 1)**: 84 tasks
  - New module routes: 7 tasks
  - Update existing routes: 10 tasks
  - New module APIs: 7 tasks
  - New module types: 7 tasks
  - New module constants: 7 tasks
  - New module pages: 7 tasks
  - Remove Manual Review pages: 20 tasks
  - New module i18n: 14 tasks
  - Cleanup i18n: 5 tasks
- **Phase 4 (User Story 2)**: 2 tasks (minimal frontend work)
- **Phase 5 (User Story 3)**: 17 tasks
- **Phase 6 (Polish)**: 10 tasks

**Parallel Opportunities**: Significant - 7 new modules can be developed in parallel, User Story 3 can run in parallel with User Story 1

**Suggested MVP Scope**: Phase 1 + Phase 2 + Phase 3 (1-2 new modules as proof of concept)
