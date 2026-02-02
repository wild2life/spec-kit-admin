# Tasks: Form-Based Editor for SupplierConMmrp Module

**Input**: Design documents from `/specs/008-mmrp-form-editor/` **Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Tests are OPTIONAL - not explicitly requested in specification, but unit tests for validation logic are recommended for quality.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Web app**: `apps/web-antd/src/` for frontend, `apps/backend-mock/api/v1/` for mock API
- All paths are relative to repository root

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Create component directory structure at `apps/web-antd/src/components/supplier-con-mmrp-form/`
- [x] T002 [P] Create API directory structure at `apps/web-antd/src/api/supplier-con-mmrp/`
- [x] T003 [P] Create mock API directory structure at `apps/backend-mock/api/v1/edi/supplierConMmrp/`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T004 [P] Create TypeScript types interface `SupplierConMmrpFormData` in `apps/web-antd/src/components/supplier-con-mmrp-form/types.ts`
- [x] T005 [P] Create TypeScript types interface `SupplierConMmrpSubmitPayload` in `apps/web-antd/src/components/supplier-con-mmrp-form/types.ts`
- [x] T006 [P] Create Zod validation schema with base fields in `apps/web-antd/src/components/supplier-con-mmrp-form/validation.ts`
- [x] T007 [P] Add conditional validation rules for feedbackResults = "1" in `apps/web-antd/src/components/supplier-con-mmrp-form/validation.ts`
- [x] T008 [P] Create data transformation utility function from form data to API payload in `apps/web-antd/src/components/supplier-con-mmrp-form/utils.ts`
- [x] T009 [P] Create data mapping utility function from original_payload to form data in `apps/web-antd/src/components/supplier-con-mmrp-form/utils.ts`

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Edit SupplierConMmrp Review Data via Form (Priority: P1) 🎯 MVP

**Goal**: Replace JSON editor with form-based editor for editing supplierConMmrp review records. When user clicks "Edit" button, open drawer with collapsible form containing all required fields with validation.

**Independent Test**: Open edit drawer for a pending review record, fill out form fields, verify form displays correctly with proper validation, submit form successfully. This delivers immediate value by providing a user-friendly editing interface.

### Implementation for User Story 1

- [x] T010 [P] [US1] Create form component structure with VbenForm in `apps/web-antd/src/components/supplier-con-mmrp-form/index.vue`
- [x] T011 [P] [US1] Implement Basic Information section (supplierCode, releaseEdition, materialCode, plantId) in `apps/web-antd/src/components/supplier-con-mmrp-form/index.vue`
- [x] T012 [P] [US1] Implement Feedback & Risk section (feedbackResults, ventureType, ventureSpecific, measures) in `apps/web-antd/src/components/supplier-con-mmrp-form/index.vue`
- [x] T013 [P] [US1] Implement Time & Quantities section (startMonth, quantityMeet1-12) in `apps/web-antd/src/components/supplier-con-mmrp-form/index.vue`
- [x] T014 [US1] Add Collapse component wrapper to organize form sections in `apps/web-antd/src/components/supplier-con-mmrp-form/index.vue`
- [x] T015 [US1] Integrate Zod validation schema with VbenForm in `apps/web-antd/src/components/supplier-con-mmrp-form/index.vue`
- [x] T016 [US1] Implement conditional field visibility based on feedbackResults value in `apps/web-antd/src/components/supplier-con-mmrp-form/index.vue`
- [x] T017 [US1] Add form data pre-population from original_payload.data[0] in `apps/web-antd/src/components/supplier-con-mmrp-form/index.vue`
- [x] T018 [US1] Create API function `submitSupplierConMmrpApi` in `apps/web-antd/src/api/supplier-con-mmrp/submit.ts`
- [x] T019 [US1] Create mock API endpoint handler in `apps/backend-mock/api/v1/edi/supplierConMmrp/submit.post.ts`
- [x] T020 [US1] Update reviews page to import form component in `apps/web-antd/src/views/supplier-con-mmrp/reviews/index.vue`
- [x] T021 [US1] Replace `handleEdit` function to open form instead of JsonEditor in `apps/web-antd/src/views/supplier-con-mmrp/reviews/index.vue`
- [x] T022 [US1] Create form submission handler `handleFormSubmit` in `apps/web-antd/src/views/supplier-con-mmrp/reviews/index.vue`
- [x] T023 [US1] Update drawer template to conditionally show form or JsonEditor in `apps/web-antd/src/views/supplier-con-mmrp/reviews/index.vue`
- [x] T024 [US1] Add form data transformation before API submission in `apps/web-antd/src/views/supplier-con-mmrp/reviews/index.vue`
- [x] T025 [US1] Add error handling for form validation errors in `apps/web-antd/src/views/supplier-con-mmrp/reviews/index.vue`
- [x] T026 [US1] Add error handling for API submission errors in `apps/web-antd/src/views/supplier-con-mmrp/reviews/index.vue`
- [x] T027 [US1] Add success message and grid refresh after successful submission in `apps/web-antd/src/views/supplier-con-mmrp/reviews/index.vue`
- [x] T028 [US1] Ensure edit button is disabled for approved records in `apps/web-antd/src/views/supplier-con-mmrp/reviews/index.vue`

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently. Users can edit supplierConMmrp review records using the form interface.

---

## Phase 4: User Story 2 - View SupplierConMmrp Review Data (Priority: P2)

**Goal**: Maintain existing JSON editor view functionality for "View JSON" buttons. When user clicks "View JSON" for original_payload or modified_payload, display JSON data in read-only mode.

**Independent Test**: Click "View JSON" buttons and verify that JSON editor opens in read-only mode displaying the data correctly. This maintains backward compatibility with existing viewing workflows.

### Implementation for User Story 2

**Note**: This functionality already exists in the current implementation. These tasks verify and ensure it continues to work correctly.

- [ ] T029 [US2] Verify "View JSON" button for original_payload opens JsonEditor in read-only mode in `apps/web-antd/src/views/supplier-con-mmrp/reviews/index.vue`
- [ ] T030 [US2] Verify "View JSON" button for modified_payload opens JsonEditor in read-only mode in `apps/web-antd/src/views/supplier-con-mmrp/reviews/index.vue`
- [ ] T031 [US2] Ensure JsonEditor is not replaced by form component when viewing (read-only mode) in `apps/web-antd/src/views/supplier-con-mmrp/reviews/index.vue`
- [ ] T032 [US2] Test that viewing functionality works independently of editing functionality in `apps/web-antd/src/views/supplier-con-mmrp/reviews/index.vue`

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently. Users can edit records using the form and view records using JSON editor.

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T033 [P] Add i18n translations for form field labels in `apps/web-antd/src/locales/langs/zh-CN/supplierConMmrp.json`
- [ ] T034 [P] Add i18n translations for form field labels in `apps/web-antd/src/locales/langs/en-US/supplierConMmrp.json`
- [ ] T035 [P] Add TailwindCSS styling to form component for consistent UI in `apps/web-antd/src/components/supplier-con-mmrp-form/index.vue`
- [ ] T036 [P] Add loading state during form submission in `apps/web-antd/src/components/supplier-con-mmrp-form/index.vue`
- [ ] T037 [P] Add form reset functionality after successful submission in `apps/web-antd/src/components/supplier-con-mmrp-form/index.vue`
- [ ] T038 [P] Handle edge case: missing or null values in original_payload when pre-populating form in `apps/web-antd/src/components/supplier-con-mmrp-form/utils.ts`
- [ ] T039 [P] Handle edge case: invalid date format in startMonth field validation in `apps/web-antd/src/components/supplier-con-mmrp-form/validation.ts`
- [ ] T040 [P] Handle edge case: non-numeric values in quantityMeet fields validation in `apps/web-antd/src/components/supplier-con-mmrp-form/validation.ts`
- [ ] T041 [P] Add input length limits for text fields (ventureSpecific, measures) in `apps/web-antd/src/components/supplier-con-mmrp-form/index.vue`
- [ ] T042 [P] Add unit tests for validation schema in `apps/web-antd/src/components/supplier-con-mmrp-form/validation.test.ts` (optional but recommended)
- [ ] T043 [P] Add unit tests for data transformation utilities in `apps/web-antd/src/components/supplier-con-mmrp-form/utils.test.ts` (optional but recommended)
- [ ] T044 [P] Run quickstart.md validation checklist to ensure all implementation steps are complete
- [ ] T045 Code cleanup and refactoring - ensure all code follows playground style patterns
- [ ] T046 Verify TypeScript strict mode compliance for all new files
- [ ] T047 Verify linting passes for all new files

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User Story 1 (P1) can start after Foundational phase
  - User Story 2 (P2) can start after Foundational phase (but is mostly verification)
  - User stories can proceed in parallel (if staffed) or sequentially in priority order
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
  - Form component (T010-T017) can be developed in parallel
  - API integration (T018-T019) can be developed in parallel with form component
  - Page integration (T020-T028) depends on form component and API being ready
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - Mostly verification tasks, can run in parallel with US1
  - No dependencies on US1 - viewing functionality is independent
  - Should be verified to ensure it still works after US1 changes

### Within Each User Story

- Form component structure before field implementation
- Field implementation can be done in parallel (different sections)
- Validation integration after all fields are implemented
- API integration can be done in parallel with form component
- Page integration depends on form component and API being ready
- Error handling and edge cases after core functionality

### Parallel Opportunities

- **Setup Phase**: All tasks (T001-T003) can run in parallel
- **Foundational Phase**: All tasks (T004-T009) can run in parallel (different files)
- **User Story 1**:
  - Form sections (T011-T013) can be implemented in parallel
  - API tasks (T018-T019) can run in parallel with form component
  - Form component (T010-T017) and API (T018-T019) can be developed in parallel
- **User Story 2**: All verification tasks (T029-T032) can run in parallel
- **Polish Phase**: Most tasks (T033-T047) can run in parallel (different files/concerns)
- **Different user stories**: US1 and US2 can be worked on in parallel by different team members

---

## Parallel Example: User Story 1

```bash
# Launch form section implementations in parallel:
Task: "Implement Basic Information section in apps/web-antd/src/components/supplier-con-mmrp-form/index.vue"
Task: "Implement Feedback & Risk section in apps/web-antd/src/components/supplier-con-mmrp-form/index.vue"
Task: "Implement Time & Quantities section in apps/web-antd/src/components/supplier-con-mmrp-form/index.vue"

# Launch API and form component in parallel:
Task: "Create API function submitSupplierConMmrpApi in apps/web-antd/src/api/supplier-con-mmrp/submit.ts"
Task: "Create mock API endpoint handler in apps/backend-mock/api/v1/edi/supplierConMmrp/submit.post.ts"
Task: "Create form component structure with VbenForm in apps/web-antd/src/components/supplier-con-mmrp-form/index.vue"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup (T001-T003)
2. Complete Phase 2: Foundational (T004-T009) - **CRITICAL - blocks all stories**
3. Complete Phase 3: User Story 1 (T010-T028)
4. **STOP and VALIDATE**: Test User Story 1 independently
   - Open edit drawer for pending record
   - Fill out all form fields
   - Verify validation works
   - Submit form successfully
   - Verify grid refreshes
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo (verification)
4. Add Polish tasks → Test → Deploy/Demo
5. Each increment adds value without breaking previous functionality

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: Form component (T010-T017)
   - Developer B: API integration (T018-T019)
   - Developer C: User Story 2 verification (T029-T032)
3. Developer A + B coordinate for page integration (T020-T028)
4. All developers contribute to Polish phase (T033-T047)

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- User Story 2 is mostly verification - existing functionality should continue to work
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
- Form component should be reusable and self-contained
- API endpoint is new (`/edi/supplierConMmrp/submit`) - different from existing `/edi/submit-reviews/{id}`
- Conditional fields (ventureType, ventureSpecific, measures) only required when feedbackResults = "1"
- All form fields must be validated according to data-model.md specifications

---

## Task Summary

- **Total Tasks**: 47
- **Setup Phase**: 3 tasks
- **Foundational Phase**: 6 tasks
- **User Story 1 (P1)**: 19 tasks
- **User Story 2 (P2)**: 4 tasks
- **Polish Phase**: 15 tasks

### Task Count per User Story

- **User Story 1**: 19 tasks (MVP - core functionality)
- **User Story 2**: 4 tasks (verification - mostly already implemented)

### Parallel Opportunities Identified

- **Setup**: 3 parallel tasks
- **Foundational**: 6 parallel tasks
- **User Story 1**:
  - 3 form sections can be parallel
  - API and form component can be parallel
  - Total: ~8-10 tasks can run in parallel
- **User Story 2**: 4 parallel verification tasks
- **Polish**: ~12 tasks can run in parallel

### Independent Test Criteria

- **User Story 1**: Open edit drawer for pending record → Fill form → Validate → Submit → Verify success
- **User Story 2**: Click "View JSON" buttons → Verify JSON editor opens in read-only mode → Verify data displays correctly

### Suggested MVP Scope

**MVP = User Story 1 only** (19 tasks + 6 foundational + 3 setup = 28 tasks total)

This delivers the core value: form-based editing interface for supplierConMmrp review records. User Story 2 is verification of existing functionality and can be done in parallel or after MVP.
