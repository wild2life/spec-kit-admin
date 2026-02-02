# Tasks: JSON Editor Component with vue3-json-editor

**Input**: Design documents from `/specs/001-json-editor/` **Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Tests are OPTIONAL - not explicitly requested in the feature specification, so test tasks are not included. Tests can be added later if needed.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Web app**: `apps/web-antd/src/components/json-editor/`
- All paths are relative to repository root

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and dependency installation

- [x] T001 Install vue3-json-editor package in apps/web-antd/package.json
- [x] T002 [P] Remove CodeMirror 6 dependencies from apps/web-antd/package.json (if migrating)
- [x] T003 Run pnpm install to install new dependencies

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core type definitions and component structure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T004 Create TypeScript type definitions in apps/web-antd/src/components/json-editor/types.ts
- [x] T005 [P] Create component export file in apps/web-antd/src/components/json-editor/index.ts
- [x] T006 [P] Create component structure in apps/web-antd/src/components/json-editor/index.vue with basic template

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Edit JSON Data (Priority: P1) 🎯 MVP

**Goal**: Implement core JSON editing functionality with syntax highlighting, validation, and read-only mode support. Users can view and edit JSON data with real-time validation feedback.

**Independent Test**: Can be fully tested by embedding the component in a page, loading JSON data, making edits, and verifying the changes are reflected. The component should display JSON with syntax highlighting, validate JSON in real-time, show error indicators for invalid JSON, emit updated JSON data when content changes, and prevent editing when in read-only mode.

### Implementation for User Story 1

- [x] T007 [US1] Import vue3-json-editor component in apps/web-antd/src/components/json-editor/index.vue
- [x] T008 [US1] Implement modelValue prop handling with v-model support in apps/web-antd/src/components/json-editor/index.vue
- [x] T009 [US1] Implement readonly prop and pass to vue3-json-editor in apps/web-antd/src/components/json-editor/index.vue
- [x] T010 [US1] Implement height and width props with default values in apps/web-antd/src/components/json-editor/index.vue
- [x] T011 [US1] Implement JSON validation logic with error detection in apps/web-antd/src/components/json-editor/index.vue
- [x] T012 [US1] Implement update:modelValue event emission on content change in apps/web-antd/src/components/json-editor/index.vue
- [x] T013 [US1] Implement change event emission with validation state in apps/web-antd/src/components/json-editor/index.vue
- [x] T014 [US1] Implement validate event emission with error details in apps/web-antd/src/components/json-editor/index.vue
- [x] T015 [US1] Implement getValue() exposed method in apps/web-antd/src/components/json-editor/index.vue
- [x] T016 [US1] Implement setValue() exposed method in apps/web-antd/src/components/json-editor/index.vue
- [x] T017 [US1] Implement format() exposed method in apps/web-antd/src/components/json-editor/index.vue
- [x] T018 [US1] Implement validate() exposed method returning JsonEditorError[] in apps/web-antd/src/components/json-editor/index.vue
- [x] T019 [US1] Handle null, undefined, and empty JSON values appropriately in apps/web-antd/src/components/json-editor/index.vue
- [x] T020 [US1] Add error handling for JSON parsing errors in apps/web-antd/src/components/json-editor/index.vue
- [x] T021 [US1] Add visual feedback for syntax errors (error indicators) in apps/web-antd/src/components/json-editor/index.vue

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently. Users can edit JSON data with syntax highlighting and validation.

---

## Phase 4: User Story 2 - Theme Switching (Priority: P2)

**Goal**: Implement theme switching functionality allowing users to switch between light and dark themes. Theme preference should persist across sessions and automatically apply system preference when set to 'auto'.

**Independent Test**: Can be fully tested by rendering the component, toggling between themes, and verifying the visual appearance changes appropriately. The component should switch themes, persist theme preference in localStorage, automatically apply system preference when theme is 'auto', and emit themeChange events.

### Implementation for User Story 2

- [x] T022 [US2] Implement theme prop with 'auto', 'light', 'dark' options in apps/web-antd/src/components/json-editor/index.vue
- [x] T023 [US2] Implement theme initialization from localStorage in apps/web-antd/src/components/json-editor/index.vue
- [x] T024 [US2] Implement system theme preference detection for 'auto' mode in apps/web-antd/src/components/json-editor/index.vue
- [x] T025 [US2] Implement showThemeToggle prop with default true in apps/web-antd/src/components/json-editor/index.vue
- [x] T026 [US2] Create theme toggle button using ant-design-vue Button component in apps/web-antd/src/components/json-editor/index.vue
- [x] T027 [US2] Implement toggleTheme() method to switch between light and dark themes in apps/web-antd/src/components/json-editor/index.vue
- [x] T028 [US2] Implement theme persistence in localStorage with key 'json-editor-theme' in apps/web-antd/src/components/json-editor/index.vue
- [x] T029 [US2] Implement themeChange event emission when theme changes in apps/web-antd/src/components/json-editor/index.vue
- [x] T030 [US2] Apply theme to vue3-json-editor component instance in apps/web-antd/src/components/json-editor/index.vue
- [x] T031 [US2] Handle theme changes while editing (no data loss) in apps/web-antd/src/components/json-editor/index.vue

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently. Users can edit JSON and switch themes with persistence.

---

## Phase 5: User Story 3 - Fullscreen Viewing (Priority: P2)

**Goal**: Implement fullscreen mode functionality allowing users to view and edit JSON data in fullscreen for better visibility of large JSON objects.

**Independent Test**: Can be fully tested by rendering the component, activating fullscreen mode, verifying the editor expands to fill the screen, and then exiting fullscreen. The component should enter fullscreen, maintain all editing functionality in fullscreen, exit fullscreen via button or Escape key, and emit fullscreenChange events.

### Implementation for User Story 3

- [x] T032 [US3] Implement showFullscreen prop with default true in apps/web-antd/src/components/json-editor/index.vue
- [x] T033 [US3] Implement fullscreen state tracking with reactive ref in apps/web-antd/src/components/json-editor/index.vue
- [x] T034 [US3] Create fullscreen button using ant-design-vue Button component in apps/web-antd/src/components/json-editor/index.vue
- [x] T035 [US3] Implement enterFullscreen() method using Fullscreen API in apps/web-antd/src/components/json-editor/index.vue
- [x] T036 [US3] Implement exitFullscreen() method using Fullscreen API in apps/web-antd/src/components/json-editor/index.vue
- [x] T037 [US3] Implement Escape key handler to exit fullscreen in apps/web-antd/src/components/json-editor/index.vue
- [x] T038 [US3] Implement fullscreenChange event emission when fullscreen state changes in apps/web-antd/src/components/json-editor/index.vue
- [x] T039 [US3] Ensure editor maintains all editing functionality while in fullscreen in apps/web-antd/src/components/json-editor/index.vue
- [x] T040 [US3] Handle fullscreen API availability check (canUseFullscreen) in apps/web-antd/src/components/json-editor/index.vue
- [x] T041 [US3] Implement fullscreen container wrapper for proper fullscreen display in apps/web-antd/src/components/json-editor/index.vue
- [x] T042 [US3] Add cleanup for fullscreen event listeners on component unmount in apps/web-antd/src/components/json-editor/index.vue

**Checkpoint**: At this point, all user stories should be independently functional. Users can edit JSON, switch themes, and use fullscreen mode.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories, final integration, and documentation

- [ ] T043 [P] Update component documentation comments in apps/web-antd/src/components/json-editor/index.vue
- [ ] T044 [P] Add JSDoc comments to all exposed methods in apps/web-antd/src/components/json-editor/index.vue
- [ ] T045 Verify component follows Vue 3 Composition API patterns with <script setup> in apps/web-antd/src/components/json-editor/index.vue
- [ ] T046 Verify all TypeScript types are properly defined in apps/web-antd/src/components/json-editor/types.ts
- [ ] T047 Verify component uses TailwindCSS for styling consistently in apps/web-antd/src/components/json-editor/index.vue
- [ ] T048 Verify component uses ant-design-vue components for controls in apps/web-antd/src/components/json-editor/index.vue
- [ ] T049 Test component with large JSON files (up to 1MB) for performance in apps/web-antd/src/components/json-editor/index.vue
- [ ] T050 Test component with deeply nested JSON structures in apps/web-antd/src/components/json-editor/index.vue
- [ ] T051 Test component with special characters and unicode in JSON data in apps/web-antd/src/components/json-editor/index.vue
- [ ] T052 Test component integration in table cells (reference: apps/web-antd/src/views/material-master-data/audits/index.vue)
- [ ] T053 Verify existing usage in apps/web-antd/src/views/material-master-data/audits/index.vue still works (same API)
- [ ] T054 Run quickstart.md validation scenarios
- [ ] T055 Code cleanup and refactoring for consistency
- [ ] T056 Verify bundle size impact of vue3-json-editor package

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P2)
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - May use localStorage but should be independently testable
- **User Story 3 (P2)**: Can start after Foundational (Phase 2) - Uses Fullscreen API but should be independently testable

### Within Each User Story

- Props before implementation
- Core functionality before events
- Events before exposed methods
- Basic implementation before edge cases
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational phase completes, User Stories 2 and 3 can start in parallel (if team capacity allows)
- Polish tasks marked [P] can run in parallel

---

## Parallel Example: User Story 1

```bash
# These tasks can be worked on in parallel (different aspects of the same file):
Task: "Implement modelValue prop handling with v-model support in apps/web-antd/src/components/json-editor/index.vue"
Task: "Implement readonly prop and pass to vue3-json-editor in apps/web-antd/src/components/json-editor/index.vue"
Task: "Implement height and width props with default values in apps/web-antd/src/components/json-editor/index.vue"
```

---

## Parallel Example: User Stories 2 and 3

```bash
# Once Foundational is complete, these can be worked on in parallel:
Developer A: User Story 2 (Theme Switching)
Developer B: User Story 3 (Fullscreen Viewing)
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
4. Add User Story 3 → Test independently → Deploy/Demo
5. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1 (P1 - MVP)
   - Developer B: User Story 2 (P2 - can start after Foundational)
   - Developer C: User Story 3 (P2 - can start after Foundational)
3. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
- Component API must remain compatible with existing usage in `apps/web-antd/src/views/material-master-data/audits/index.vue`
- All code must follow Vue 3 Composition API with `<script setup>` syntax
- All code must use TypeScript strict mode
- All styling must use TailwindCSS
- All UI controls must use ant-design-vue components

---

## Summary

- **Total Tasks**: 56
- **Phase 1 (Setup)**: 3 tasks
- **Phase 2 (Foundational)**: 3 tasks
- **Phase 3 (User Story 1 - MVP)**: 15 tasks
- **Phase 4 (User Story 2)**: 10 tasks
- **Phase 5 (User Story 3)**: 11 tasks
- **Phase 6 (Polish)**: 14 tasks

- **Parallel Opportunities**:
  - Setup tasks: 1 parallel task
  - Foundational tasks: 2 parallel tasks
  - User Stories 2 and 3 can be worked on in parallel after Foundational
  - Polish tasks: Multiple parallel opportunities

- **Independent Test Criteria**:
  - **User Story 1**: Embed component, load JSON, edit, verify changes reflected with validation
  - **User Story 2**: Render component, toggle themes, verify appearance changes and persistence
  - **User Story 3**: Render component, activate fullscreen, verify expansion and functionality

- **Suggested MVP Scope**: User Story 1 only (Phase 1 + Phase 2 + Phase 3)
