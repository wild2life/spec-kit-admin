# Feishu OAuth 2.0 Flow Documentation

**Feature**: Feishu Third-Party Authentication  
**Date**: 2024-12-04

## Overview

This document describes the OAuth 2.0 authorization code flow used for Feishu third-party authentication.

## Flow Diagram

```
┌─────────┐         ┌──────────┐         ┌─────────┐         ┌──────────┐
│  User   │         │ Frontend │         │ Feishu  │         │ Backend  │
└────┬────┘         └────┬─────┘         └────┬────┘         └────┬─────┘
     │                   │                     │                    │
     │ 1. Click Login    │                     │                    │
     ├──────────────────>│                     │                    │
     │                   │                     │                    │
     │                   │ 2. Redirect to      │                    │
     │                   │    Feishu Auth      │                    │
     │                   ├────────────────────>│                    │
     │                   │                     │                    │
     │                   │ 3. User Auth        │                    │
     │<──────────────────┼─────────────────────┤                    │
     │                   │                     │                    │
     │ 4. Authenticate   │                     │                    │
     ├───────────────────┼────────────────────>│                    │
     │                   │                     │                    │
     │                   │ 5. Redirect with    │                    │
     │                   │    code             │                    │
     │<──────────────────┼─────────────────────┤                    │
     │                   │                     │                    │
     │                   │ 6. POST /feishu-login│                   │
     │                   │    { code }         │                    │
     │                   ├─────────────────────────────────────────>│
     │                   │                     │                    │
     │                   │                     │ 7. Exchange code   │
     │                   │                     │    for token       │
     │                   │                     ├───────────────────>│
     │                   │                     │                    │
     │                   │                     │ 8. Token response  │
     │                   │                     │<───────────────────┤
     │                   │                     │                    │
     │                   │ 9. { accessToken }  │                    │
     │<──────────────────┼─────────────────────────────────────────┤
     │                   │                     │                    │
     │ 10. Fetch user    │                     │                    │
     │     info & redirect│                    │                    │
     │<──────────────────┤                     │                    │
     │                   │                     │                    │
```

## Step-by-Step Flow

### Step 1: User Initiates Login

User clicks the Feishu login button on the login page.

**Frontend Action**: `FeishuLogin` component's `handleLogin()` method is called.

### Step 2: Redirect to Feishu

Frontend constructs the Feishu authorization URL and redirects the browser.

**Authorization URL**:

```
https://accounts.feishu.cn/open-apis/authen/v1/authorize?
  client_id=cli_a99ef467cfe5501c&
  redirect_uri={encodeURIComponent(redirectUri)}&
  response_type=code&
  scope=openid
```

**Parameters**:

- `client_id`: Feishu App ID (`cli_a99ef467cfe5501c`)
- `redirect_uri`: Environment-specific redirect URL
  - Production: `https://edi.imotion.ai/auth/login`
  - Development: `http://localhost:{port}/auth/login`
- `response_type`: Always `code` for authorization code flow
- `scope`: Minimum `openid` scope

**Frontend Action**: `window.location.href = authorizationUrl`

### Step 3: User Authentication at Feishu

User is redirected to Feishu's authentication page. User enters credentials and authorizes the application.

**Feishu Action**: Validates user credentials and generates authorization code.

### Step 4: Feishu Redirects with Code

Feishu redirects the browser back to the `redirect_uri` with an authorization code.

**Success Redirect**:

```
/auth/login?code=authorization_code_here
```

**Error Redirect** (if user cancels):

```
/auth/login?error=access_denied&error_description=User%20cancelled
```

### Step 5: Frontend Detects Code

Frontend login page detects the `code` query parameter in the URL.

**Frontend Action**:

- Check for `code` parameter in `onMounted` hook
- If present, call `feishuAuthLogin(code)`
- Clear `code` from URL to prevent re-processing

### Step 6: Exchange Code for Token

Frontend sends the authorization code to the backend API.

**API Request**:

```http
POST /feishu-login
Content-Type: application/json

{
  "code": "authorization_code_here"
}
```

**Frontend Action**: `feishuLoginApi({ code })`

### Step 7: Backend Validates Code

Backend exchanges the authorization code with Feishu's token endpoint.

**Backend Action**:

1. Receives code from frontend
2. Calls Feishu token endpoint: `POST https://open.feishu.cn/open-apis/authen/v1/oidc/access_token`
3. Validates code and receives access token from Feishu
4. Creates or retrieves user account
5. Generates application access token
6. Returns access token to frontend

### Step 8: Frontend Receives Token

Backend returns the access token to the frontend.

**API Response**:

```json
{
  "code": 0,
  "data": {
    "accessToken": "jwt_token_here"
  },
  "message": "Login successful"
}
```

### Step 9: Process Token

Frontend processes the access token using existing authentication flow.

**Frontend Action**:

1. Store token in `accessStore.setAccessToken(accessToken)`
2. Fetch user info: `getUserInfoApi()`
3. Fetch access codes: `getAccessCodesApi()`
4. Store user info in `userStore`
5. Redirect to home page or intended destination

### Step 10: Login Complete

User is authenticated and redirected to the application home page.

## Error Handling

### User Cancels Authentication

**Scenario**: User clicks "Cancel" at Feishu authentication page

**Feishu Redirect**:

```
/auth/login?error=access_denied&error_description=User%20cancelled
```

**Frontend Action**:

1. Detect `error` query parameter
2. Display user-friendly error message
3. Stay on login page
4. Clear error from URL

### Invalid or Expired Code

**Scenario**: Authorization code is invalid, expired, or already used

**Backend Response**:

```json
{
  "code": 400,
  "error": "Invalid authorization code",
  "message": "The provided authorization code is invalid or has expired"
}
```

**Frontend Action**:

1. Display error message to user
2. Stay on login page
3. Allow user to retry

### Service Unavailable

**Scenario**: Feishu or backend service is unavailable

**Frontend Action**:

1. Catch network error or timeout
2. Display "Service temporarily unavailable" message
3. Allow user to retry later

## Security Considerations

1. **HTTPS Required**: All OAuth flows must use HTTPS in production
2. **Redirect URI Validation**: Feishu validates redirect URI matches registered URI
3. **Code Expiration**: Authorization codes expire quickly (typically 10 minutes)
4. **Single Use**: Codes can only be used once
5. **Token Storage**: Access tokens stored securely in browser (existing mechanism)

## Configuration

### Feishu App Configuration

- **App ID**: `cli_a99ef467cfe5501c`
- **Redirect URIs** (must be registered in Feishu app settings):
  - Production: `https://edi.imotion.ai/auth/login`
  - Development: `http://localhost:*` (wildcard for dynamic ports)

### Frontend Configuration

- **Environment Detection**: Use `import.meta.env.PROD` to detect environment
- **Redirect URI Construction**:
  - Production: Hardcoded production URL
  - Development: `window.location.origin + '/auth/login'`

## Testing

### Manual Testing Steps

1. Click Feishu login button
2. Verify redirect to Feishu authentication page
3. Authenticate with Feishu credentials
4. Verify redirect back to `/auth/login?code=xxx`
5. Verify automatic code processing
6. Verify successful login and redirect to home page

### Error Testing

1. Cancel authentication at Feishu → Verify error message
2. Use expired code → Verify error message
3. Simulate network error → Verify error handling

## References

- Feishu OAuth Documentation: https://open.feishu.cn/document/ukTMukTMukTM/uMTNz4yM1MjLzUzM
- OAuth 2.0 RFC 6749: https://tools.ietf.org/html/rfc6749
