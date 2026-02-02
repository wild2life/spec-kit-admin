# Implementation Tasks: User Information Interface Change

**Feature**: User Information Interface Change  
**Branch**: `004-user-info-change`  
**Date**: 2024-12-19  
**Spec**: [spec.md](./spec.md) | **Plan**: [plan.md](./plan.md)

## Overview

This document breaks down the implementation into actionable, dependency-ordered tasks organized by user story. Each task is independently executable and follows the checklist format for tracking.

**Total Tasks**: 24  
**Applications**: 4 (web-antd, web-ele, web-naive, web-tdesign)  
**MVP Scope**: User Story 1 (P1) - Core API endpoint update

## Task Summary by User Story

- **User Story 1 (P1)**: 12 tasks - API endpoint updates and permission removal
- **User Story 2 (P2)**: 4 tasks - Profile page verification
- **User Story 3 (P2)**: 4 tasks - Cross-application consistency verification
- **Polish Phase**: 4 tasks - Final verification and cleanup

## Dependencies

```
Phase 1 (Setup) → Phase 2 (US1) → Phase 3 (US2) → Phase 4 (US3) → Phase 5 (Polish)
```

**Story Dependencies**:

- US1 must complete before US2 (UI depends on API)
- US2 can proceed in parallel with US3 (different concerns)
- US3 requires US1 (consistency checks need updated API)

## Parallel Execution Opportunities

- **US1 Tasks**: All 4 applications can be updated in parallel (different files)
- **US2 Tasks**: All 4 profile pages can be verified in parallel
- **US3 Tasks**: All 4 applications can be verified in parallel

---

## Phase 1: Setup & Preparation

### Story Goal

Prepare the development environment and verify API response format before making changes.

### Independent Test

- API response format is verified and documented
- Development environment is ready for changes

### Tasks

- [ ] T001 Verify API response format from `/users/profile` endpoint using provided curl command
- [ ] T002 Document any differences between API response and existing `UserInfo` type structure
- [ ] T003 Create backup branch or ensure current branch is clean before starting changes

---

## Phase 2: User Story 1 - Retrieve Updated User Information (P1)

### Story Goal

Update all API endpoints from `/user/info` to `/users/profile` and remove permission validation across all four frontend applications. This enables users to retrieve their user information through the updated interface.

### Independent Test

- All four applications can successfully call `/users/profile` endpoint
- User information is retrieved and stored correctly
- Permission validation code is removed/commented out
- Login flow works without permission codes

### Acceptance Criteria

1. ✅ Authenticated users can retrieve user information from `/users/profile`
2. ✅ User information matches current account state
3. ✅ Unauthenticated requests are denied with appropriate error
4. ✅ Updated account information is returned correctly

### Implementation Tasks

#### API Endpoint Updates (4 applications - can be done in parallel)

- [x] T004 [P] [US1] Update getUserInfoApi endpoint to `/users/profile` in `apps/web-antd/src/api/core/user.ts`
- [x] T005 [P] [US1] Update getUserInfoApi endpoint to `/users/profile` in `apps/web-ele/src/api/core/user.ts`
- [x] T006 [P] [US1] Update getUserInfoApi endpoint to `/users/profile` in `apps/web-naive/src/api/core/user.ts`
- [x] T007 [P] [US1] Update getUserInfoApi endpoint to `/users/profile` in `apps/web-tdesign/src/api/core/user.ts`

#### Remove Permission API Calls (4 applications - can be done in parallel)

- [x] T008 [P] [US1] Remove getAccessCodesApi import and comment out function in `apps/web-antd/src/api/core/auth.ts`
- [x] T009 [P] [US1] Remove getAccessCodesApi import and comment out function in `apps/web-ele/src/api/core/auth.ts`
- [x] T010 [P] [US1] Remove getAccessCodesApi import and comment out function in `apps/web-naive/src/api/core/auth.ts`
- [x] T011 [P] [US1] Remove getAccessCodesApi import and comment out function in `apps/web-tdesign/src/api/core/auth.ts`

#### Update Authentication Stores (4 applications - can be done in parallel)

- [x] T012 [P] [US1] Remove getAccessCodesApi from Promise.all() and comment out setAccessCodes in `apps/web-antd/src/store/auth.ts` (authLogin and feishuAuthLogin methods)
- [x] T013 [P] [US1] Remove getAccessCodesApi from Promise.all() and comment out setAccessCodes in `apps/web-ele/src/store/auth.ts` (authLogin and feishuAuthLogin methods)
- [x] T014 [P] [US1] Remove getAccessCodesApi from Promise.all() and comment out setAccessCodes in `apps/web-naive/src/store/auth.ts` (authLogin and feishuAuthLogin methods)
- [x] T015 [P] [US1] Remove getAccessCodesApi from Promise.all() and comment out setAccessCodes in `apps/web-tdesign/src/store/auth.ts` (authLogin and feishuAuthLogin methods)

---

## Phase 3: User Story 2 - Display User Information in User Interface (P2)

### Story Goal

Verify that user information displays correctly in profile/settings pages across all applications after the API endpoint change.

### Independent Test

- Navigate to profile/settings page in each application
- Verify all user information fields display correctly
- Verify no errors occur when optional fields are missing
- Verify fields are properly labeled and formatted

### Acceptance Criteria

1. ✅ Profile pages display all user information fields correctly
2. ✅ Fields are clearly labeled and formatted
3. ✅ Missing optional fields are handled gracefully

### Implementation Tasks

#### Profile Page Verification (4 applications - can be done in parallel)

- [x] T016 [P] [US2] Verify getUserInfoApi usage and display in `apps/web-antd/src/views/_core/profile/base-setting.vue`
- [x] T017 [P] [US2] Verify getUserInfoApi usage and display in `apps/web-ele/src/views/_core/profile/base-setting.vue`
- [x] T018 [P] [US2] Verify getUserInfoApi usage and display in `apps/web-naive/src/views/_core/profile/base-setting.vue`
- [x] T019 [P] [US2] Verify getUserInfoApi usage and display in `apps/web-tdesign/src/views/_core/profile/base-setting.vue`

---

## Phase 4: User Story 3 - Handle User Information Updates Across System (P2)

### Story Goal

Ensure all system components consistently use the updated user information structure across all four applications.

### Independent Test

- All components that use user information work correctly
- User information is consistently formatted across all applications
- No inconsistencies between applications

### Acceptance Criteria

1. ✅ All components receive user information in updated format
2. ✅ Components correctly interpret and display all fields
3. ✅ Changes are reflected consistently across all components

### Implementation Tasks

#### Cross-Application Consistency Verification (4 applications - can be done in parallel)

- [x] T020 [P] [US3] Verify user information consistency across all components in `apps/web-antd/src/`
- [x] T021 [P] [US3] Verify user information consistency across all components in `apps/web-ele/src/`
- [x] T022 [P] [US3] Verify user information consistency across all components in `apps/web-naive/src/`
- [x] T023 [P] [US3] Verify user information consistency across all components in `apps/web-tdesign/src/`

---

## Phase 5: Polish & Cross-Cutting Concerns

### Story Goal

Final verification, testing, and cleanup to ensure the implementation is complete and production-ready.

### Independent Test

- All applications compile without errors
- All applications pass linting checks
- Manual testing confirms all acceptance criteria are met
- No console errors or warnings

### Tasks

- [x] T024 Run TypeScript compilation check for all four applications and fix any type errors
- [x] T025 Run linting check for all modified files and fix any linting errors
- [x] T026 Perform manual testing: login flow, profile page display, and error handling in all four applications
- [x] T027 Verify no console errors or warnings when using updated user information endpoints

---

## Implementation Strategy

### MVP First Approach

**MVP Scope**: Complete User Story 1 (P1) only

- Update API endpoints in all 4 applications
- Remove permission validation
- Verify basic login flow works

**MVP Deliverable**: Users can log in and retrieve user information from the new endpoint.

### Incremental Delivery

1. **Increment 1 (MVP)**: User Story 1 - Core API functionality
2. **Increment 2**: User Story 2 - UI verification
3. **Increment 3**: User Story 3 - System-wide consistency
4. **Increment 4**: Polish - Final verification

### Parallel Execution Strategy

**Phase 2 (US1) - Maximum Parallelism**:

- Tasks T004-T007: Update API endpoints (4 parallel tasks)
- Tasks T008-T011: Remove permission API (4 parallel tasks)
- Tasks T012-T015: Update auth stores (4 parallel tasks)

**Phase 3 (US2) - Maximum Parallelism**:

- Tasks T016-T019: Verify profile pages (4 parallel tasks)

**Phase 4 (US3) - Maximum Parallelism**:

- Tasks T020-T023: Verify consistency (4 parallel tasks)

### Testing Strategy

**Manual Testing** (per application):

1. Login with valid credentials
2. Verify user information loads correctly
3. Navigate to profile page
4. Verify all fields display correctly
5. Test error scenarios (invalid token, network error)

**Automated Testing** (if applicable):

- Update API mocks to use `/users/profile`
- Remove access codes from test data
- Run existing test suite

---

## Task Details Reference

### API Endpoint Update Pattern

**File**: `apps/{app}/src/api/core/user.ts`

**Before**:

```typescript
export async function getUserInfoApi() {
  return requestClient.get<UserInfo>('/user/info');
}
```

**After**:

```typescript
export async function getUserInfoApi() {
  return requestClient.get<UserInfo>('/users/profile');
}
```

### Remove Permission API Pattern

**File**: `apps/{app}/src/api/core/auth.ts`

**Before**:

```typescript
import {
  getAccessCodesApi,
  getUserInfoApi,
  // ...
} from '#/api';

export async function getAccessCodesApi() {
  return requestClient.get<string[]>('/auth/codes');
}
```

**After**:

```typescript
import {
  // getAccessCodesApi,  // Removed - permission validation temporarily disabled
  getUserInfoApi,
  // ...
} from '#/api';

// Temporarily disabled - permission validation removed
// export async function getAccessCodesApi() {
//   return requestClient.get<string[]>('/auth/codes');
// }
```

### Update Auth Store Pattern

**File**: `apps/{app}/src/store/auth.ts`

**Before**:

```typescript
const [fetchUserInfoResult, accessCodes] = await Promise.all([
  fetchUserInfo(),
  getAccessCodesApi(),
]);

userInfo = fetchUserInfoResult;
userStore.setUserInfo(userInfo);
accessStore.setAccessCodes(accessCodes);
```

**After**:

```typescript
// Removed getAccessCodesApi call - permission validation temporarily disabled
userInfo = await fetchUserInfo();

userStore.setUserInfo(userInfo);
// Temporarily disabled - permission validation removed
// accessStore.setAccessCodes(accessCodes);
```

---

## Notes

- All changes are limited to `apps/*` directory (no changes to `packages/`)
- Code is commented out (not deleted) for potential future restoration
- All four applications must be updated consistently
- Response format verification (T001) should be done before starting implementation
- If API response format differs from UserInfo type, additional mapping may be needed
