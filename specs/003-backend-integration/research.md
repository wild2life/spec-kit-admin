# Research: Backend Service Integration

**Feature**: Backend Service Integration  
**Date**: 2024-12-04  
**Status**: Complete

## Research Areas

### 1. Vite Proxy Configuration for External Backend Services

**Decision**: Use Vite proxy with `target: 'https://edi.imotion.ai'` and no path rewriting

**Rationale**:

- Vite proxy allows routing `/api` requests to external backend during development
- No path rewriting needed because backend expects `/api/v1` prefix
- `changeOrigin: true` ensures proper host header for external domains
- Proxy handles CORS issues automatically in development

**Configuration Pattern**:

```typescript
proxy: {
  '/api': {
    target: 'https://edi.imotion.ai',
    changeOrigin: true,
    // No rewrite - preserves /api/v1 prefix
    ws: true, // WebSocket support
  },
}
```

**Alternatives Considered**:

- Direct API calls without proxy: Rejected - causes CORS issues in development
- Path rewriting: Rejected - backend expects `/api/v1` prefix, not just `/v1`

### 2. Environment Variable Management

**Decision**: Use `.env.development` and `.env.production` files for environment-specific configuration

**Rationale**:

- Vite automatically loads `.env.development` in development mode
- Vite automatically loads `.env.production` in production mode
- Environment variables prefixed with `VITE_` are exposed to client code
- `VITE_NITRO_MOCK` is already supported by the build system

**Environment Variables**:

- `VITE_NITRO_MOCK=false` - Disables Nitro mock service
- `VITE_GLOB_API_URL=https://edi.imotion.ai/api/v1` - Sets API base URL

**Alternatives Considered**:

- Hardcoded configuration: Rejected - not flexible for different environments
- Runtime configuration: Considered but unnecessary - environment variables are sufficient

### 3. Mock Service Disabling Mechanism

**Decision**: Use `VITE_NITRO_MOCK=false` environment variable to disable mock service

**Rationale**:

- Existing mechanism already implemented in `internal/vite-config/src/utils/env.ts`
- Mock plugin (`viteNitroMockPlugin`) is conditionally loaded based on `nitroMock` boolean
- When `VITE_NITRO_MOCK=false`, the plugin is not loaded, mock service doesn't start
- No code changes required - just environment variable configuration

**Implementation Details**:

- `loadAndConvertEnv()` reads `VITE_NITRO_MOCK` and converts to boolean
- `loadApplicationPlugins()` conditionally loads `viteNitroMockPlugin` based on `nitroMock` flag
- When disabled, proxy routes directly to real backend instead of mock service

**Alternatives Considered**:

- Code changes to disable mock: Rejected - environment variable is cleaner and more flexible
- Removing mock plugin entirely: Rejected - need ability to re-enable for development

### 4. API URL Configuration

**Decision**: Set `VITE_GLOB_API_URL=/api/v1` (relative path) for API requests

**Rationale**:

- `VITE_GLOB_API_URL` is used by `useAppConfig()` hook to set `apiURL`
- `apiURL` is used by `createRequestClient()` to set base URL for API requests
- Using relative path `/api/v1` allows:
  - **Development**: Proxy intercepts `/api` requests and forwards to `https://edi.imotion.ai`
  - **Production**: Relative path resolves to current domain, or can be configured via reverse proxy
- Backend base URL is `https://edi.imotion.ai` (without `/api/v1`)
- `/api/v1` is the common API prefix for all endpoints

**Usage Flow**:

1. Environment variable `VITE_GLOB_API_URL=/api/v1` is loaded
2. `useAppConfig()` extracts it and sets `apiURL`
3. `createRequestClient(apiURL)` uses it as base URL
4. In development: Requests to `/api/v1/endpoint` are proxied to `https://edi.imotion.ai/api/v1/endpoint`
5. In production: Requests use relative path or can be configured via reverse proxy

**Alternatives Considered**:

- Absolute URL (`https://edi.imotion.ai/api/v1`): Rejected - relative path is more flexible for different deployment scenarios
- Hardcoded API URL: Rejected - not flexible for different environments
- Runtime detection: Considered but unnecessary - environment variables work well

### 5. Proxy vs Direct API Calls

**Decision**: Use proxy in development, direct calls in production

**Rationale**:

- **Development**: Proxy handles CORS, allows local development without backend CORS configuration
- **Production**: Direct calls are more efficient, no proxy overhead
- Vite proxy only works in development mode
- Production builds use `VITE_GLOB_API_URL` directly

**When Each is Used**:

- **Development with proxy**: Requests to `/api/v1/*` are proxied to `https://edi.imotion.ai/api/v1/*`
- **Production**: Requests use relative path `/api/v1` (can be configured via reverse proxy to point to `https://edi.imotion.ai/api/v1`)

**Alternatives Considered**:

- Always use proxy: Rejected - unnecessary overhead in production
- Always use direct calls: Rejected - CORS issues in development

### 6. Path Handling and API Prefix

**Decision**: Preserve `/api/v1` prefix in all requests

**Rationale**:

- Backend service expects `/api/v1` as the common prefix
- Vite proxy should not rewrite paths (no `rewrite` function)
- API requests from application include `/api/v1` prefix
- Proxy forwards requests with full path to backend

**Request Flow**:

1. Application makes request to `/api/v1/endpoint`
2. Vite proxy intercepts `/api` requests
3. Proxy forwards to `https://edi.imotion.ai/api/v1/endpoint` (preserves full path)
4. Backend receives request with correct path

**Alternatives Considered**:

- Rewrite to remove `/api`: Rejected - backend needs `/api/v1` prefix
- Rewrite to change prefix: Rejected - backend expects `/api/v1` exactly

## Implementation Notes

- Mock service disabling is automatic when `VITE_NITRO_MOCK=false` - no code changes needed
- Proxy configuration change is minimal - just update target URL
- Environment variables must be set in `.env.development` for development
- Production environment should also have `VITE_GLOB_API_URL=/api/v1` configured
- **IMPORTANT**: When updating `.env` files, preserve existing fields (e.g., `VITE_DEVTOOLS`) - only add or modify required fields
- No changes to `internal/` directory required - existing infrastructure supports this
- Backend base URL: `https://edi.imotion.ai` (without `/api/v1` suffix)
- API prefix: `/api/v1` (common prefix for all endpoints)

## Security Considerations

1. **HTTPS**: Backend URL uses HTTPS, ensuring secure communication
2. **CORS**: Proxy handles CORS in development, production backend must support CORS
3. **Environment Variables**: Sensitive URLs should be in environment files, not committed to code
4. **Proxy Security**: Vite proxy only works in development, production uses direct calls

## Performance Considerations

1. **Proxy Overhead**: Minimal in development, not used in production
2. **Network Latency**: Same as direct calls (proxy is transparent)
3. **Request Format**: No changes to request format, no additional processing
