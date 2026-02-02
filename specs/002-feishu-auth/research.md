# Research: Feishu Third-Party Authentication

**Feature**: Feishu Third-Party Authentication  
**Date**: 2024-12-04  
**Status**: Complete

## Research Areas

### 1. Feishu OAuth 2.0 Authorization Code Flow

**Decision**: Use OAuth 2.0 authorization code flow with redirect-based authentication

**Rationale**:

- Standard OAuth 2.0 flow, widely supported and secure
- Matches the pattern used by Dingding login in the codebase
- Feishu's official documentation supports this flow
- Provides better security than implicit flow (code is exchanged server-side)

**Implementation Details**:

- Authorization URL: `https://accounts.feishu.cn/open-apis/authen/v1/authorize`
- Required parameters:
  - `client_id`: `cli_a99ef467cfe5501c` (Feishu App ID)
  - `redirect_uri`: Environment-specific redirect URL
  - `response_type`: `code` (authorization code flow)
  - `scope`: `openid` (minimum required scope)
- After user authentication, Feishu redirects to `redirect_uri` with `code` query parameter
- The `code` is then exchanged for access token via backend API (`/feishu-login`)

**Alternatives Considered**:

- Implicit flow: Rejected - less secure, tokens exposed in URL
- PKCE flow: Considered but not required by Feishu for web apps, adds complexity

### 2. Environment-Specific Configuration

**Decision**: Use environment variables and runtime detection for redirect URLs

**Rationale**:

- Production: `https://edi.imotion.ai/auth/login`
- Development: `localhost:${VITE_PORT}/auth/login` (dynamic port from Vite config)
- Need to detect environment at runtime to construct correct redirect URL

**Implementation Approach**:

- Use `import.meta.env.PROD` to detect production vs development
- Use `window.location.origin` for development (handles dynamic ports)
- Use hardcoded production URL for production environment
- Store Feishu App ID in environment variables or app config

**Alternatives Considered**:

- Hardcode both URLs: Rejected - doesn't handle dynamic dev ports
- Backend-provided redirect URL: Considered but adds unnecessary API call

### 3. OAuth State Parameter

**Decision**: Not implementing state parameter for initial version

**Rationale**:

- State parameter is recommended for CSRF protection
- However, the existing Dingding login doesn't use state parameter
- For consistency and simplicity, we'll follow the same pattern
- Can be added in future if security requirements demand it

**Alternatives Considered**:

- Implement state parameter: Considered but adds complexity (state storage, validation)
- Use sessionStorage for state: Considered but not needed for initial version

### 4. Error Handling

**Decision**: Handle Feishu OAuth errors and backend API errors separately

**Rationale**:

- Feishu may return errors in redirect URL (e.g., `error` and `error_description` query parameters)
- Backend API may return errors when exchanging code for token
- Need to handle both scenarios with appropriate user-facing error messages

**Error Scenarios**:

1. User cancels authentication at Feishu → Redirect with `error=access_denied`
2. Invalid/expired code → Backend API returns error
3. Feishu service unavailable → Network error or timeout
4. Backend service unavailable → API request fails

**Implementation Approach**:

- Check for `error` query parameter in redirect URL
- Display user-friendly error messages using ant-design-vue `message` component
- Use existing error handling patterns from `useAuthStore`

### 5. Integration with Existing Authentication

**Decision**: Extend `useAuthStore` with `feishuAuthLogin` method, following existing `authLogin` pattern

**Rationale**:

- Maintains consistency with existing authentication flow
- Reuses existing token storage, user info fetching, and redirect logic
- Minimal changes to existing code

**Implementation Pattern**:

```typescript
async function feishuAuthLogin(code: string) {
  // Similar to authLogin but calls /feishu-login endpoint
  // Returns same structure: { userInfo, accessToken }
}
```

**Code Detection in Login Route**:

- Check for `code` query parameter in login page `onMounted` hook
- If present and no other login in progress, automatically call `feishuAuthLogin`
- Clear the `code` from URL after processing to prevent re-processing

### 6. Component Structure

**Decision**: Create `feishu-login.vue` component in `apps/web-antd/src/views/_core/authentication/` following `dingding-login.vue` pattern

**Rationale**:

- **CRITICAL CONSTRAINT**: Cannot modify `packages/` directory, so component must be in `apps/web-antd/`
- Consistency with existing third-party login implementations
- Reusable component that can be used via `AuthenticationLogin` component's `third-party-login` slot
- Follows Vben component patterns

**Component Structure**:

- Location: `apps/web-antd/src/views/_core/authentication/feishu-login.vue`
- Props: `clientId` (Feishu App ID, optional), `redirectUri` (optional, auto-detected)
- Methods: `handleLogin()` - constructs Feishu auth URL and redirects
- Template: `VbenIconButton` with inline SVG Feishu icon (no dependency on packages/icons)

**Integration**:

- Use `AuthenticationLogin` component's `third-party-login` slot in `login.vue`
- Import and use `FeishuLogin` component within the slot
- No modification to `packages/effects/common-ui/src/ui/authentication/third-party-login.vue`

### 7. Internationalization

**Decision**: Add i18n keys for Feishu login in `apps/web-antd/src/locales/langs/*/page.json` under `auth` section

**Rationale**:

- **CRITICAL CONSTRAINT**: Cannot modify `packages/locales/` directory
- `apps/web-antd/src/locales/langs/*/page.json` already has an `auth` section for authentication-related strings
- Maintains consistency with existing i18n structure in the app
- Supports both zh-CN and en-US locales
- All user-facing text must be internationalized

**Required i18n Keys** (added to `page.json` under `auth` section):

- `auth.feishuLogin`: "飞书登录" / "Feishu Login"
- `auth.feishuLoginError`: "飞书登录失败，请稍后再试" / "Feishu login failed, please try again"
- `auth.feishuLoginCancelled`: "已取消飞书登录" / "Feishu login cancelled"

### 8. API Integration

**Decision**: Create `feishuLoginApi` function in `apps/web-antd/src/api/core/auth.ts`

**Rationale**:

- Follows existing API structure (loginApi, logoutApi, etc.)
- Uses existing `requestClient` for consistent error handling
- Type-safe with TypeScript interfaces

**API Contract**:

- Endpoint: `POST /feishu-login`
- Request body: `{ code: string }`
- Response: Same as `loginApi` - `{ accessToken: string }`
- Error handling: Standard API error response format

## References

- Feishu OAuth Documentation: https://open.feishu.cn/document/ukTMukTMukTM/uMTNz4yM1MjLzUzM
- Existing Dingding Login Implementation: `packages/effects/common-ui/src/ui/authentication/dingding-login.vue`
- Existing Auth Store: `apps/web-antd/src/store/auth.ts`
- Vben Component Patterns: `playground/src/views/examples/`

## Open Questions Resolved

1. **Q**: Should we use state parameter for CSRF protection?  
   **A**: No, for consistency with existing Dingding login pattern.

2. **Q**: How to handle environment-specific redirect URLs?  
   **A**: Use runtime detection with `import.meta.env.PROD` and `window.location.origin`.

3. **Q**: Should Feishu login be automatically triggered when code is present?  
   **A**: Yes, detect code in login route and automatically process it.

4. **Q**: Where should Feishu App ID be configured?  
   **A**: In app config (similar to Dingding config), accessible via `useAppConfig`.

## Implementation Notes

- **CRITICAL**: Feishu icon will be implemented as inline SVG in the component (cannot modify `packages/icons`)
- Need to verify Feishu OAuth scope requirements (minimum `openid` scope)
- Backend API endpoint `/feishu-login` must be implemented to exchange code for token
- Consider adding loading state during code processing to prevent duplicate requests
- Use `AuthenticationLogin` component's `third-party-login` slot to inject Feishu login button (cannot modify packages)
- All internationalization keys must be added to `apps/web-antd/src/locales/langs/*/page.json` (not packages/locales)
