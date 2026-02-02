# Implementation Plan: User Information Interface Change

**Branch**: `004-user-info-change` | **Date**: 2024-12-19 | **Spec**: [spec.md](./spec.md) **Input**: Feature specification from `/specs/004-user-info-change/spec.md`

## Summary

This feature updates the user information API endpoint from `/user/info` to `/users/profile` and removes permission validation by eliminating the `getAccessCodesApi` interface call. The implementation includes:

1. **API Endpoint Update**: Change all `getUserInfoApi` calls from `/user/info` to `/users/profile` across all frontend applications
2. **Remove Permission Validation**: Remove `getAccessCodesApi` calls and comment out `accessStore.setAccessCodes(accessCodes)` in authentication stores
3. **Response Format Verification**: Verify and adapt to the new API response format from `/users/profile` endpoint
4. **Cross-Application Updates**: Update all four frontend applications (web-antd, web-ele, web-naive, web-tdesign) consistently

The technical approach maintains backward compatibility with existing user information data structure while updating the endpoint and simplifying the authentication flow by removing permission code validation.

## Technical Context

**Language/Version**: TypeScript 5.x, Vue 3.x  
**Primary Dependencies**: Vue 3 Composition API, Pinia, @vben/request, @vben/types  
**Storage**: Browser localStorage/sessionStorage (via Pinia persist), backend session management  
**Testing**: Vitest (unit tests), Vue Test Utils (component tests)  
**Target Platform**: Web browser (modern browsers supporting ES2020+)  
**Project Type**: Web application (Vue 3 SPA)  
**Performance Goals**:

- User information retrieval should complete in < 1 second for 95% of requests
- No performance degradation from endpoint change
- Maintain existing authentication flow performance

**Constraints**:

- **CRITICAL**: Only files in `apps/*` directory may be modified or created (no changes to `packages/` directory)
- Must update all four frontend applications consistently (web-antd, web-ele, web-naive, web-tdesign)
- Must maintain existing UserInfo type structure (from @vben/types) unless response format changes
- Must comment out (not delete) `accessStore.setAccessCodes(accessCodes)` calls for potential future restoration
- Must remove `getAccessCodesApi` calls from Promise.all() in auth stores
- New endpoint: `/users/profile` (replaces `/user/info`)
- Must verify response format matches existing UserInfo type or update type mapping if needed

**Scale/Scope**:

- Four frontend applications to update (web-antd, web-ele, web-naive, web-tdesign)
- One API endpoint change per application (4 files: `apps/*/src/api/core/user.ts`)
- Two authentication store updates per application (4 files: `apps/*/src/store/auth.ts`)
- Potential profile page updates if they directly call the API (4 files: `apps/*/src/views/_core/profile/base-setting.vue`)

**Known Unknowns**:

- **NEEDS CLARIFICATION**: Exact response format from `/users/profile` endpoint - need to verify if it matches existing UserInfo type structure
- **NEEDS CLARIFICATION**: Whether the response format includes all fields from current UserInfo (userId, username, realName, avatar, roles, desc, homePath, token)
- **NEEDS CLARIFICATION**: Whether authentication token format or requirements have changed

## Constitution Check

_GATE: Must pass before Phase 0 research. Re-check after Phase 1 design._

Verify compliance with project standards (based on existing codebase patterns):

- **Code Quality & Style**: ✅ Yes - Will follow existing code style patterns, using Composition API with `<script setup>`, TypeScript strict mode, consistent with existing auth store patterns
- **Testing Standards**: ✅ Yes - Changes are minimal and focused on API endpoint updates; existing tests should continue to work with endpoint mock updates
- **UX Consistency**: ✅ Yes - No UI changes, only backend API endpoint updates; user experience remains unchanged
- **Performance**: ✅ Yes - Endpoint change should have no performance impact; removing permission API call may slightly improve login performance
- **Component Usage**: ✅ Yes - No new components, only updating existing API calls
- **Directory Structure**: ✅ Yes - Code changes will be in `apps/*/src/api/core/` and `apps/*/src/store/` directories. **CRITICAL**: No modifications to `packages/` directory
- **Technology Stack**: ✅ Yes - Vue 3 + Composition API, TypeScript, Pinia - all compliant with existing stack

**No violations or deviations identified.**

## Project Structure

### Documentation (this feature)

```text
specs/004-user-info-change/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
└── contracts/           # Phase 1 output (/speckit.plan command)
    └── users-profile-api.yaml
```

### Source Code (repository root)

```text
apps/
├── web-antd/
│   └── src/
│       ├── api/
│       │   └── core/
│       │       ├── user.ts                    # Update getUserInfoApi endpoint to /users/profile
│       │       └── auth.ts                    # Remove getAccessCodesApi import and calls
│       ├── store/
│       │   └── auth.ts                        # Comment out setAccessCodes, remove getAccessCodesApi from Promise.all
│       └── views/
│           └── _core/
│               └── profile/
│                   └── base-setting.vue       # Verify getUserInfoApi usage (if needed)
├── web-ele/
│   └── src/
│       ├── api/
│       │   └── core/
│       │       ├── user.ts                    # Update getUserInfoApi endpoint to /users/profile
│       │       └── auth.ts                    # Remove getAccessCodesApi import and calls
│       ├── store/
│       │   └── auth.ts                        # Comment out setAccessCodes, remove getAccessCodesApi from Promise.all
│       └── views/
│           └── _core/
│               └── profile/
│                   └── base-setting.vue       # Verify getUserInfoApi usage (if needed)
├── web-naive/
│   └── src/
│       ├── api/
│       │   └── core/
│       │       ├── user.ts                    # Update getUserInfoApi endpoint to /users/profile
│       │       └── auth.ts                    # Remove getAccessCodesApi import and calls
│       ├── store/
│       │   └── auth.ts                        # Comment out setAccessCodes, remove getAccessCodesApi from Promise.all
│       └── views/
│           └── _core/
│               └── profile/
│                   └── base-setting.vue       # Verify getUserInfoApi usage (if needed)
└── web-tdesign/
    └── src/
        ├── api/
        │   └── core/
        │       ├── user.ts                    # Update getUserInfoApi endpoint to /users/profile
        │       └── auth.ts                    # Remove getAccessCodesApi import and calls
        ├── store/
        │   └── auth.ts                        # Comment out setAccessCodes, remove getAccessCodesApi from Promise.all
        └── views/
            └── _core/
                └── profile/
                    └── base-setting.vue       # Verify getUserInfoApi usage (if needed)
```

**Structure Decision**:

- **CRITICAL CONSTRAINT**: All code changes must be within `apps/*` directory only
- Update API endpoint in `apps/*/src/api/core/user.ts` (4 files)
- Remove `getAccessCodesApi` from imports and calls in `apps/*/src/api/core/auth.ts` (4 files)
- Update authentication stores in `apps/*/src/store/auth.ts` (4 files) to:
  - Remove `getAccessCodesApi` from Promise.all()
  - Comment out `accessStore.setAccessCodes(accessCodes)` calls
- Verify profile pages don't need updates (they use the same `getUserInfoApi` function)

## Complexity Tracking

> **No violations identified - all requirements comply with constitution**

## Phase 0: Research & Design Decisions

### Research Areas

1. **API Response Format**: Analyze the response format from `/users/profile` endpoint using the provided curl command to verify field structure and data types
2. **UserInfo Type Compatibility**: Verify if the new API response matches existing `UserInfo` type from `@vben/types` or if mapping is needed
3. **Authentication Flow Impact**: Analyze impact of removing permission validation on existing authentication and authorization flows
4. **Cross-Application Consistency**: Ensure all four applications (web-antd, web-ele, web-naive, web-tdesign) are updated identically

### Key Design Decisions

- **Endpoint Change**: `/user/info` → `/users/profile` (RESTful plural form, more semantic naming)
- **Permission Validation**: Temporarily disabled by removing `getAccessCodesApi` calls and commenting out `setAccessCodes`
- **Code Preservation**: Comment out (don't delete) `setAccessCodes` calls for potential future restoration
- **Promise.all() Simplification**: Remove `getAccessCodesApi()` from Promise.all(), keep only `fetchUserInfo()`
- **Type Safety**: Maintain existing `UserInfo` type unless response format requires changes

## Phase 1: Design Artifacts

See generated files:

- `research.md` - API response format analysis and compatibility verification
- `data-model.md` - User information entity structure and field mappings
- `contracts/users-profile-api.yaml` - OpenAPI specification for `/users/profile` endpoint
- `quickstart.md` - Step-by-step implementation guide for updating all applications
