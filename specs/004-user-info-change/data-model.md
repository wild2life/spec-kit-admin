# Data Model: User Information Interface

**Feature**: User Information Interface Change  
**Date**: 2024-12-19  
**Branch**: `004-user-info-change`

## Entity: UserInfo

### Overview

The `UserInfo` entity represents the complete user account information returned by the `/users/profile` endpoint. This entity is used throughout the application for authentication, authorization, and user profile display.

### Type Definition

```typescript
interface UserInfo extends BasicUserInfo {
  // From BasicUserInfo (base type)
  userId: string; // User unique identifier
  username: string; // Login username
  realName: string; // Display name/nickname
  avatar: string; // Avatar image URL
  roles?: string[]; // User roles (optional array)

  // Extended fields
  desc: string; // User description/bio
  homePath: string; // Default home page path after login
  token: string; // Access token (JWT)
}
```

### Field Descriptions

#### BasicUserInfo Fields (inherited)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `userId` | `string` | Yes | Unique identifier for the user account |
| `username` | `string` | Yes | Username used for login authentication |
| `realName` | `string` | Yes | Display name shown in the UI |
| `avatar` | `string` | Yes | URL or path to user's avatar image |
| `roles` | `string[]` | No | Array of role identifiers for role-based access control |

#### Extended Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `desc` | `string` | Yes | User description or biography text |
| `homePath` | `string` | Yes | Default route path to redirect user after successful login |
| `token` | `string` | Yes | JWT access token for authenticated API requests |

### Data Sources

- **API Endpoint**: `GET /api/v1/users/profile`
- **Authentication**: Bearer token (JWT) required in Authorization header
- **Response Format**: JSON object matching UserInfo structure

### Validation Rules

1. **userId**: Must be a non-empty string, unique across all users
2. **username**: Must be a non-empty string, used for login
3. **realName**: Must be a non-empty string, displayed in UI
4. **avatar**: Must be a valid URL or path string (can be empty string if no avatar)
5. **roles**: Optional array, if present must contain string elements
6. **desc**: Must be a string (can be empty)
7. **homePath**: Must be a valid route path string
8. **token**: Must be a valid JWT token string

### State Transitions

#### User Information Lifecycle

```
[Not Authenticated]
    ↓
[Login Request] → [Receive accessToken]
    ↓
[Fetch UserInfo] → [GET /users/profile with Bearer token]
    ↓
[Store UserInfo] → [userStore.setUserInfo(userInfo)]
    ↓
[Authenticated State] → [UserInfo available in store]
    ↓
[Logout] → [Clear UserInfo] → [Not Authenticated]
```

### Relationships

#### UserInfo → AccessStore

- **Relationship**: UserInfo.token is stored in `accessStore.accessToken`
- **Purpose**: Token used for authenticated API requests
- **Update**: Token updated when UserInfo is fetched

#### UserInfo → UserStore

- **Relationship**: Complete UserInfo object stored in `userStore.userInfo`
- **Purpose**: User profile data available throughout application
- **Update**: Updated on login and when user info is refreshed

#### UserInfo → Router

- **Relationship**: UserInfo.homePath used for post-login redirect
- **Purpose**: Navigate user to their default home page
- **Update**: Used during authentication flow

### Data Flow

#### Authentication Flow (Updated)

```
1. User submits login credentials
   ↓
2. POST /auth/login → Receive { accessToken }
   ↓
3. Store accessToken in accessStore
   ↓
4. GET /users/profile (with Bearer token)
   ↓
5. Receive UserInfo response
   ↓
6. Store UserInfo in userStore
   ↓
7. Redirect to userInfo.homePath
```

**Note**: Permission codes (`getAccessCodesApi`) are no longer fetched in this flow.

### API Response Mapping

#### Expected Response Structure

The `/users/profile` endpoint should return a JSON object with the following structure:

```json
{
  "userId": "1",
  "username": "admin",
  "realName": "Administrator",
  "avatar": "/avatar/admin.jpg",
  "roles": ["admin", "user"],
  "desc": "System administrator",
  "homePath": "/dashboard",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### Field Mapping (if API response differs)

If the API response uses different field names, a mapping function may be required:

```typescript
// Example mapping if API uses snake_case
function mapApiResponseToUserInfo(apiResponse: any): UserInfo {
  return {
    userId: apiResponse.user_id || apiResponse.userId,
    username: apiResponse.username,
    realName: apiResponse.real_name || apiResponse.realName,
    avatar: apiResponse.avatar,
    roles: apiResponse.roles,
    desc: apiResponse.desc || apiResponse.description,
    homePath: apiResponse.home_path || apiResponse.homePath,
    token: apiResponse.token || apiResponse.access_token,
  };
}
```

### Data Persistence

#### Storage Location

- **Runtime**: Stored in Pinia store (`userStore.userInfo`)
- **Persistence**: UserInfo is not persisted to localStorage (only token is persisted)
- **Session**: UserInfo is cleared on logout or token expiration

#### Persistence Strategy

- **Access Token**: Persisted in `accessStore` (localStorage)
- **UserInfo**: Not persisted, fetched on each login
- **Rationale**: UserInfo may change on backend, always fetch fresh data

### Error Handling

#### Missing Fields

- **Required fields**: If any required field is missing, treat as error
- **Optional fields**: Use default values (empty string, empty array)
- **Type mismatches**: Validate types and handle conversion if needed

#### Error Scenarios

1. **401 Unauthorized**: Token invalid/expired → Redirect to login
2. **404 Not Found**: Endpoint not found → Log error, show user-friendly message
3. **500 Server Error**: Backend error → Show error notification, allow retry
4. **Network Error**: Connection failed → Show error, allow retry
5. **Invalid Response**: Malformed JSON or missing fields → Log error, show message

### Migration Notes

#### From `/user/info` to `/users/profile`

- **Endpoint Change**: URL path updated, response format should remain the same
- **No Data Migration**: No database or data structure changes
- **Type Compatibility**: UserInfo type remains unchanged
- **Backward Compatibility**: Not required (direct replacement)

#### Permission Codes Removal

- **Previous**: UserInfo + AccessCodes fetched together
- **Current**: Only UserInfo fetched
- **Impact**: Permission-based access control temporarily disabled
- **Future**: AccessCodes can be restored by uncommenting code

### Usage Examples

#### Fetching UserInfo

```typescript
// In auth store
async function fetchUserInfo() {
  const userInfo = await getUserInfoApi(); // GET /users/profile
  userStore.setUserInfo(userInfo);
  return userInfo;
}
```

#### Using UserInfo

```typescript
// In components
const userStore = useUserStore();
const userInfo = computed(() => userStore.userInfo);

// Access fields
const displayName = computed(() => userInfo.value?.realName);
const avatarUrl = computed(() => userInfo.value?.avatar);
```

#### Checking Roles

```typescript
// Role-based access
const hasAdminRole = computed(
  () => userInfo.value?.roles?.includes('admin') ?? false,
);
```

## Summary

The `UserInfo` entity structure remains unchanged from the previous implementation. The only changes are:

1. **Endpoint**: `/user/info` → `/users/profile`
2. **Permission Codes**: No longer fetched alongside UserInfo
3. **Authentication Flow**: Simplified to single API call

The data model maintains type safety and consistency across all frontend applications.
