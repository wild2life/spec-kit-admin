# Research: User Information Interface Change

**Feature**: User Information Interface Change  
**Date**: 2024-12-19  
**Branch**: `004-user-info-change`

## Research Objectives

1. Verify the response format from the new `/users/profile` endpoint
2. Ensure compatibility with existing `UserInfo` type structure
3. Analyze impact of removing permission validation
4. Document any required data transformations

## API Response Format Analysis

### New Endpoint Details

**Endpoint**: `GET /api/v1/users/profile`  
**Authentication**: Bearer token (JWT)  
**Base URL**: `https://edi.imotion.ai/api/v1`

### Expected Response Structure

Based on the curl command provided and existing `UserInfo` type structure, the response should contain:

```typescript
interface UserInfo {
  userId: string;
  username: string;
  realName: string;
  avatar: string;
  roles?: string[];
  desc: string;
  homePath: string;
  token: string;
}
```

### Response Format Verification

**Decision**: Verify response format matches existing UserInfo structure

**Rationale**:

- The existing codebase uses `UserInfo` type from `@vben/types`
- All frontend applications expect this structure
- Type safety must be maintained

**Action Required**:

- Execute the provided curl command to verify actual response format
- Compare response fields with existing `UserInfo` type
- Document any field name differences or missing fields
- Update type mapping if response structure differs

**Alternatives Considered**:

- Creating a new type and mapping layer (rejected - adds unnecessary complexity)
- Modifying UserInfo type in packages (rejected - constraint: only modify apps/\*)

### Field Mapping Considerations

**Decision**: Use direct mapping if response matches UserInfo, otherwise create adapter function

**Rationale**:

- Maintains type safety
- Allows for field name differences between API and frontend types
- Keeps changes isolated to apps/\* directory

**Implementation Approach**:

- If response matches UserInfo exactly: Direct assignment
- If response has different field names: Create mapping function in `getUserInfoApi()`
- If response has additional fields: Extract only required fields

## Permission Validation Removal

### Current Implementation

**Current Flow**:

1. User logs in → receives accessToken
2. Parallel requests: `fetchUserInfo()` and `getAccessCodesApi()`
3. Store user info and access codes
4. Access codes used for permission checks

**New Flow**:

1. User logs in → receives accessToken
2. Single request: `fetchUserInfo()`
3. Store user info only
4. Permission checks temporarily disabled

### Impact Analysis

**Decision**: Comment out (don't delete) `setAccessCodes` calls

**Rationale**:

- Requirement states "temporarily" remove permission validation
- Commenting preserves code for future restoration
- Maintains code history and intent

**Affected Components**:

- `apps/*/src/store/auth.ts` - `authLogin()` and `feishuAuthLogin()` methods
- `apps/*/src/api/core/auth.ts` - `getAccessCodesApi()` function (remove import, keep function for potential future use)

**Security Considerations**:

- Permission-based access control temporarily disabled
- Role-based access (via `roles` field in UserInfo) may still function if implemented separately
- Ensure other permission checks in the application don't break

## Cross-Application Consistency

### Applications to Update

1. **web-antd** - Ant Design Vue implementation
2. **web-ele** - Element Plus implementation
3. **web-naive** - Naive UI implementation
4. **web-tdesign** - TDesign implementation

### Consistency Requirements

**Decision**: Apply identical changes across all four applications

**Rationale**:

- All applications share the same authentication flow
- Same API endpoint and response format
- Maintains consistency across the codebase

**Change Pattern**:

- Same endpoint update: `/user/info` → `/users/profile`
- Same permission removal pattern
- Same code commenting style

## Authentication Token Handling

### Token Format

**Decision**: Maintain existing Bearer token authentication

**Rationale**:

- No changes to authentication mechanism
- Only endpoint URL changes
- Token format remains JWT

**Verification**:

- Confirm `/users/profile` accepts same Bearer token format
- Verify token validation still works
- Ensure no additional headers required

## Error Handling

### API Error Responses

**Decision**: Maintain existing error handling patterns

**Rationale**:

- Error handling is already implemented in `requestClient`
- No changes to error response format expected
- Existing try-catch blocks should continue to work

**Considerations**:

- 401 Unauthorized - token invalid/expired
- 404 Not Found - endpoint not found (shouldn't happen after update)
- 500 Server Error - backend issues

## Performance Impact

### Expected Performance Changes

**Decision**: Performance should improve slightly

**Rationale**:

- Removing one API call (`getAccessCodesApi`) from Promise.all()
- Login flow becomes faster (one less network request)
- User info retrieval unchanged (same endpoint, different URL)

**Metrics**:

- Current: 2 parallel requests (user info + access codes)
- New: 1 request (user info only)
- Expected improvement: ~50% reduction in login API calls

## Backward Compatibility

### Migration Strategy

**Decision**: Direct endpoint replacement (no backward compatibility needed)

**Rationale**:

- Old endpoint `/user/info` will be replaced by `/users/profile`
- No gradual migration required
- All applications updated simultaneously

**Rollback Plan**:

- Revert endpoint to `/user/info` if issues occur
- Uncomment `setAccessCodes` calls if permission validation needed
- Restore `getAccessCodesApi` calls if required

## Testing Considerations

### Test Coverage

**Decision**: Update API mocks and integration tests

**Rationale**:

- Ensure tests reflect new endpoint
- Verify permission removal doesn't break tests
- Maintain test coverage

**Test Updates Required**:

- Update API endpoint mocks from `/user/info` to `/users/profile`
- Remove access codes from test data
- Update authentication flow tests

## Summary of Decisions

1. **Response Format**: Verify matches UserInfo type, create mapping if needed
2. **Permission Removal**: Comment out (don't delete) setAccessCodes calls
3. **Consistency**: Apply identical changes across all four applications
4. **Token Handling**: Maintain existing Bearer token authentication
5. **Error Handling**: Keep existing error handling patterns
6. **Performance**: Expected improvement from removing one API call
7. **Backward Compatibility**: Direct replacement, no migration needed
8. **Testing**: Update mocks and tests to reflect changes

## Open Questions Resolved

- ✅ Endpoint change: `/user/info` → `/users/profile`
- ✅ Permission validation: Temporarily disabled
- ✅ Code preservation: Comment out, don't delete
- ⚠️ Response format: Needs verification via curl command execution
- ⚠️ Field mapping: Depends on actual response format

## Next Steps

1. Execute curl command to verify actual response format
2. Compare response with UserInfo type structure
3. Document any required field mappings
4. Proceed with implementation based on findings
