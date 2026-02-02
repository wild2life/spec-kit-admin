# Backend Service Integration Contract

**Feature**: Backend Service Integration  
**Date**: 2024-12-04  
**Type**: Configuration Contract

## Overview

This document defines the contract for integrating the frontend application with the real backend service, replacing the mock service.

## Backend Service Endpoint

**Base URL**: `https://edi.imotion.ai`

**Protocol**: HTTPS

**API Prefix**: `/api/v1` (common prefix for all API endpoints)

**Full API URL**: `https://edi.imotion.ai/api/v1`

## Request Format

### Request Structure

All API requests follow this structure:

```
Method: GET | POST | PUT | DELETE | PATCH
URL: https://edi.imotion.ai/api/v1/{endpoint}
Headers:
  - Authorization: Bearer {token} (if authenticated)
  - Accept-Language: {locale}
  - Content-Type: application/json (for POST/PUT/PATCH)
Body: JSON object (for POST/PUT/PATCH)
```

### Example Request

```http
POST https://edi.imotion.ai/api/v1/auth/login
Content-Type: application/json
Accept-Language: zh-CN

{
  "username": "user@example.com",
  "password": "password123"
}
```

## Response Format

### Success Response

```json
{
  "code": 0,
  "data": {
    // Response data
  },
  "message": "Success message (optional)"
}
```

### Error Response

```json
{
  "code": 400,
  "error": "Error type",
  "message": "Error message"
}
```

## Development Proxy Configuration

### Vite Proxy Setup

In development mode, requests are proxied through Vite:

**Proxy Configuration**:

- **Path Pattern**: `/api/*`
- **Target**: `https://edi.imotion.ai`
- **Rewrite**: None (preserves `/api/v1` prefix)
- **Change Origin**: `true`
- **WebSocket**: `true`

**Request Flow**:

1. Application makes request to `/api/v1/endpoint`
2. Vite proxy intercepts `/api` requests
3. Proxy forwards to `https://edi.imotion.ai/api/v1/endpoint`
4. Backend processes and returns response
5. Proxy forwards response to application

## Production Configuration

In production mode, requests go directly to backend:

**Direct Request Flow**:

1. Application makes request using relative path from `VITE_GLOB_API_URL` (`/api/v1`)
2. Request goes to `/api/v1/endpoint` (relative to current domain)
3. In production, reverse proxy (e.g., nginx) can route `/api/v1` to `https://edi.imotion.ai/api/v1`
4. Backend processes and returns response
5. Response returned to application

## Environment Variables

### Required Variables

- `VITE_NITRO_MOCK`: `false` (to disable mock service)
- `VITE_GLOB_API_URL`: `/api/v1` (relative path for API prefix)

**Note**: When updating `.env` files, preserve existing fields (e.g., `VITE_DEVTOOLS`). Only add or modify the required fields.

### Environment-Specific Configuration

**Development** (`.env.development`):

```bash
# Preserve existing fields (e.g., VITE_DEVTOOLS=...)

# Disable Nitro mock service
VITE_NITRO_MOCK=false

# Backend service API URL (relative path)
VITE_GLOB_API_URL=/api/v1
```

**Production** (`.env.production`):

```bash
# Preserve existing fields

# Backend service API URL (relative path)
VITE_GLOB_API_URL=/api/v1
```

**Note**: In production, the relative path `/api/v1` can be configured via reverse proxy (e.g., nginx) to point to `https://edi.imotion.ai/api/v1`.

## Authentication

Authentication follows existing patterns:

- **Token Format**: `Bearer {accessToken}`
- **Header Name**: `Authorization`
- **Token Storage**: Access store (existing mechanism)
- **Token Refresh**: Existing refresh token mechanism

## Error Handling

### Network Errors

- **Connection Timeout**: Display user-friendly error message
- **Network Unavailable**: Display appropriate error message
- **CORS Errors**: Should not occur in development (proxy handles), backend must support CORS in production

### Backend Errors

- **4xx Errors**: Display error message from backend response
- **5xx Errors**: Display generic server error message
- **Authentication Errors**: Trigger re-authentication flow

## CORS Requirements

### Development

- CORS handled by Vite proxy (no backend CORS configuration needed)

### Production

- Backend must support CORS for application domain
- Required headers:
  - `Access-Control-Allow-Origin`: Application domain
  - `Access-Control-Allow-Methods`: GET, POST, PUT, DELETE, PATCH
  - `Access-Control-Allow-Headers`: Authorization, Content-Type, Accept-Language

## WebSocket Support

- WebSocket connections use same proxy configuration
- `ws: true` in proxy config enables WebSocket proxying
- WebSocket URL: `wss://edi.imotion.ai/api/v1/ws` (if supported)

## Validation

### Configuration Validation

- Backend URL must be valid HTTPS URL
- API prefix must be `/api/v1`
- Environment variables must be set correctly

### Request Validation

- All requests must include `/api/v1` prefix
- Authentication tokens must be valid format
- Request body must match expected schema

## Testing

### Manual Testing

1. Verify mock service is disabled
2. Verify API requests route to correct backend
3. Test authentication flow
4. Test error handling
5. Verify CORS (in production)

### Network Inspection

- Use browser DevTools Network tab
- Verify request URLs point to `https://edi.imotion.ai/api/v1`
- Verify no requests to `http://localhost:5320`
- Check response status codes and data

## Rollback Procedure

To revert to mock service:

1. Set `VITE_NITRO_MOCK=true` in `.env.development`
2. Restore proxy target to `http://localhost:5320/api`
3. Restart development server

## Security Considerations

1. **HTTPS Only**: All communication must use HTTPS
2. **Token Security**: Tokens stored securely, not exposed in URLs
3. **CORS**: Properly configured to prevent unauthorized access
4. **Environment Variables**: Sensitive URLs in environment files, not code
