# Quickstart: User Information Interface Change

**Feature**: User Information Interface Change  
**Date**: 2024-12-19  
**Branch**: `004-user-info-change`

## Overview

This guide provides step-by-step instructions for updating the user information API endpoint from `/user/info` to `/users/profile` and removing permission validation across all frontend applications.

## Prerequisites

- Access to the codebase
- Understanding of TypeScript and Vue 3
- Knowledge of the project structure
- All four frontend applications available (web-antd, web-ele, web-naive, web-tdesign)

## Implementation Steps

### Step 1: Update API Endpoint in User API Files

For each application, update the `getUserInfoApi` function to use the new endpoint.

#### Files to Update (4 files total):

- `apps/web-antd/src/api/core/user.ts`
- `apps/web-ele/src/api/core/user.ts`
- `apps/web-naive/src/api/core/user.ts`
- `apps/web-tdesign/src/api/core/user.ts`

#### Change Required:

**Before:**

```typescript
export async function getUserInfoApi() {
  return requestClient.get<UserInfo>('/user/info');
}
```

**After:**

```typescript
export async function getUserInfoApi() {
  return requestClient.get<UserInfo>('/users/profile');
}
```

### Step 2: Remove getAccessCodesApi from Auth API Files

For each application, remove the `getAccessCodesApi` import and function (or comment it out if you want to preserve it for future use).

#### Files to Update (4 files total):

- `apps/web-antd/src/api/core/auth.ts`
- `apps/web-ele/src/api/core/auth.ts`
- `apps/web-naive/src/api/core/auth.ts`
- `apps/web-tdesign/src/api/core/auth.ts`

#### Change Required:

**Before:**

```typescript
import { getAccessCodesApi, getUserInfoApi, loginApi, logoutApi } from '#/api';

// ... later in file ...

export async function getAccessCodesApi() {
  return requestClient.get<string[]>('/auth/codes');
}
```

**After:**

```typescript
import {
  // getAccessCodesApi,  // Removed - permission validation temporarily disabled
  getUserInfoApi,
  loginApi,
  logoutApi,
} from '#/api';

// ... later in file ...

// Temporarily disabled - permission validation removed
// export async function getAccessCodesApi() {
//   return requestClient.get<string[]>('/auth/codes');
// }
```

### Step 3: Update Authentication Stores

For each application, update the `authLogin` and `feishuAuthLogin` methods to remove `getAccessCodesApi` calls and comment out `setAccessCodes`.

#### Files to Update (4 files total):

- `apps/web-antd/src/store/auth.ts`
- `apps/web-ele/src/store/auth.ts`
- `apps/web-naive/src/store/auth.ts`
- `apps/web-tdesign/src/store/auth.ts`

#### Change Required in `authLogin` method:

**Before:**

```typescript
import { getAccessCodesApi, getUserInfoApi, loginApi, logoutApi } from '#/api';

// ... in authLogin method ...

const [fetchUserInfoResult, accessCodes] = await Promise.all([
  fetchUserInfo(),
  getAccessCodesApi(),
]);

userInfo = fetchUserInfoResult;

userStore.setUserInfo(userInfo);
accessStore.setAccessCodes(accessCodes);
```

**After:**

```typescript
import {
  // getAccessCodesApi,  // Removed - permission validation temporarily disabled
  getUserInfoApi,
  loginApi,
  logoutApi,
} from '#/api';

// ... in authLogin method ...

// Removed getAccessCodesApi call - permission validation temporarily disabled
userInfo = await fetchUserInfo();

userStore.setUserInfo(userInfo);
// Temporarily disabled - permission validation removed
// accessStore.setAccessCodes(accessCodes);
```

#### Change Required in `feishuAuthLogin` method (if present):

**Before:**

```typescript
const [fetchUserInfoResult, accessCodes] = await Promise.all([
  fetchUserInfo(),
  getAccessCodesApi(),
]);

userInfo = fetchUserInfoResult;

userStore.setUserInfo(userInfo);
accessStore.setAccessCodes(accessCodes);
```

**After:**

```typescript
// Removed getAccessCodesApi call - permission validation temporarily disabled
userInfo = await fetchUserInfo();

userStore.setUserInfo(userInfo);
// Temporarily disabled - permission validation removed
// accessStore.setAccessCodes(accessCodes);
```

### Step 4: Verify Profile Pages (Optional Check)

Verify that profile pages correctly use the updated `getUserInfoApi` function. These files should not require changes as they use the API function indirectly.

#### Files to Check (4 files total):

- `apps/web-antd/src/views/_core/profile/base-setting.vue`
- `apps/web-ele/src/views/_core/profile/base-setting.vue`
- `apps/web-naive/src/views/_core/profile/base-setting.vue`
- `apps/web-tdesign/src/views/_core/profile/base-setting.vue`

**Action**: No changes required - these files use `getUserInfoApi()` which will automatically use the new endpoint.

## Implementation Checklist

Use this checklist to track progress across all applications:

### web-antd

- [ ] Update `apps/web-antd/src/api/core/user.ts` - Change endpoint to `/users/profile`
- [ ] Update `apps/web-antd/src/api/core/auth.ts` - Remove `getAccessCodesApi`
- [ ] Update `apps/web-antd/src/store/auth.ts` - Remove `getAccessCodesApi` calls, comment out `setAccessCodes`
- [ ] Verify `apps/web-antd/src/views/_core/profile/base-setting.vue` - No changes needed

### web-ele

- [ ] Update `apps/web-ele/src/api/core/user.ts` - Change endpoint to `/users/profile`
- [ ] Update `apps/web-ele/src/api/core/auth.ts` - Remove `getAccessCodesApi`
- [ ] Update `apps/web-ele/src/store/auth.ts` - Remove `getAccessCodesApi` calls, comment out `setAccessCodes`
- [ ] Verify `apps/web-ele/src/views/_core/profile/base-setting.vue` - No changes needed

### web-naive

- [ ] Update `apps/web-naive/src/api/core/user.ts` - Change endpoint to `/users/profile`
- [ ] Update `apps/web-naive/src/api/core/auth.ts` - Remove `getAccessCodesApi`
- [ ] Update `apps/web-naive/src/store/auth.ts` - Remove `getAccessCodesApi` calls, comment out `setAccessCodes`
- [ ] Verify `apps/web-naive/src/views/_core/profile/base-setting.vue` - No changes needed

### web-tdesign

- [ ] Update `apps/web-tdesign/src/api/core/user.ts` - Change endpoint to `/users/profile`
- [ ] Update `apps/web-tdesign/src/api/core/auth.ts` - Remove `getAccessCodesApi`
- [ ] Update `apps/web-tdesign/src/store/auth.ts` - Remove `getAccessCodesApi` calls, comment out `setAccessCodes`
- [ ] Verify `apps/web-tdesign/src/views/_core/profile/base-setting.vue` - No changes needed

## Testing

### Manual Testing Steps

1. **Login Flow Test**:
   - Start the application
   - Log in with valid credentials
   - Verify user information is loaded correctly
   - Verify no errors in console related to `getAccessCodesApi`
   - Verify user is redirected to home page

2. **User Profile Test**:
   - Navigate to user profile/settings page
   - Verify user information displays correctly
   - Verify all fields are populated (username, realName, avatar, etc.)

3. **Feishu Login Test** (if applicable):
   - Test Feishu third-party login flow
   - Verify user information loads after Feishu authentication
   - Verify no errors related to permission codes

4. **Error Handling Test**:
   - Test with invalid/expired token
   - Verify appropriate error messages
   - Verify redirect to login page

### Automated Testing

Update any existing tests that mock the `/user/info` endpoint:

1. Update API mocks to use `/users/profile`
2. Remove access codes from test data
3. Update authentication flow tests to reflect single API call
4. Run test suite to ensure all tests pass

## Verification

### Code Review Checklist

- [ ] All four applications updated consistently
- [ ] Endpoint changed from `/user/info` to `/users/profile` in all user.ts files
- [ ] `getAccessCodesApi` removed/commented from all auth.ts files
- [ ] `getAccessCodesApi` calls removed from all auth store files
- [ ] `setAccessCodes` calls commented out (not deleted) in all auth store files
- [ ] No TypeScript compilation errors
- [ ] No linting errors
- [ ] All imports updated correctly

### Functional Verification

- [ ] Login works correctly in all applications
- [ ] User information displays correctly
- [ ] No console errors related to missing `getAccessCodesApi`
- [ ] Profile pages load without errors
- [ ] Feishu login works (if applicable)

## Rollback Plan

If issues occur, follow these steps to rollback:

1. **Revert Endpoint Change**:
   - Change `/users/profile` back to `/user/info` in all `user.ts` files

2. **Restore Permission Validation**:
   - Uncomment `getAccessCodesApi` imports and functions
   - Uncomment `setAccessCodes` calls
   - Restore `Promise.all()` with both API calls

3. **Test Rollback**:
   - Verify login flow works with old endpoint
   - Verify permission codes are fetched again

## Common Issues and Solutions

### Issue: TypeScript Error - Cannot find module 'getAccessCodesApi'

**Solution**: Ensure `getAccessCodesApi` is removed from all import statements in auth store files.

### Issue: Runtime Error - getAccessCodesApi is not a function

**Solution**: Verify that all calls to `getAccessCodesApi()` have been removed from authentication stores.

### Issue: User Info Not Loading

**Solution**:

- Verify the new endpoint `/users/profile` is accessible
- Check network tab for API call status
- Verify Bearer token is being sent correctly
- Check if response format matches UserInfo type

### Issue: Permission Checks Failing

**Solution**: This is expected - permission validation has been temporarily disabled. If permission checks are needed, uncomment the `setAccessCodes` code.

## Next Steps

After implementation:

1. Test all applications thoroughly
2. Update API documentation if needed
3. Update any integration tests
4. Monitor for any issues in production
5. Document any response format differences if discovered

## Summary

This implementation involves:

- **4 API files** updated (user.ts in each app)
- **4 Auth API files** updated (auth.ts in each app)
- **4 Store files** updated (auth.ts in each app)
- **Total: 12 files** modified across 4 applications

All changes are straightforward endpoint updates and code removal/comments. The implementation maintains type safety and follows existing code patterns.
