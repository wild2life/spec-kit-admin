# Data Model: Backend Service Integration

**Feature**: Backend Service Integration  
**Date**: 2024-12-04

## Entities

### BackendServiceConfiguration

Represents the configuration for connecting to backend services.

**Attributes**:

- `backendBaseUrl` (string, required): The backend service base URL (e.g., `https://edi.imotion.ai`)
- `apiPrefix` (string, required): Common API prefix (e.g., `/api/v1`)
- `apiUrl` (string, required): Relative API URL path (e.g., `/api/v1`)
- `mockEnabled` (boolean, required): Whether mock service is enabled (`true`) or disabled (`false`)
- `environment` (string, required): Environment type (`development`, `staging`, `production`)
- `proxyTarget` (string, optional): Vite proxy target URL for development (e.g., `https://edi.imotion.ai`)

**Validation Rules**:

- `backendBaseUrl` must be a valid HTTPS URL (without `/api/v1` suffix)
- `apiPrefix` must be `/api/v1`
- `apiUrl` must be a relative path starting with `/` (e.g., `/api/v1`)
- `proxyTarget` must be a valid URL (HTTPS recommended)
- `mockEnabled` must be boolean value (`true` or `false`)

**Lifecycle**:

1. Configuration loaded from environment variables at build/start time
2. Vite reads `.env.development` or `.env.production` files
3. Environment variables are processed by `loadAndConvertEnv()`
4. Configuration applied to Vite proxy and API client
5. Changes require application restart to take effect

### ApiRequestRouting

Represents the routing of API requests to either mock or real backend service.

**Attributes**:

- `targetUrl` (string, required): Final destination URL for API requests
- `routingType` (string, required): Routing type (`mock`, `proxy`, `direct`)
- `requestPath` (string, required): API request path (e.g., `/api/v1/auth/login`)
- `preservePrefix` (boolean, required): Whether to preserve `/api/v1` prefix

**Validation Rules**:

- `targetUrl` must be accessible from the application
- `routingType` must be one of: `mock`, `proxy`, `direct`
- `requestPath` must start with `/api/v1` prefix

**State Transitions**:

```
[Development with Mock]
  ↓ (VITE_NITRO_MOCK=false)
[Development with Proxy]
  ↓ (Production Build)
[Production Direct]
```

**State Descriptions**:

1. **Development with Mock**: Requests routed to `http://localhost:5320/api` (mock service)
2. **Development with Proxy**: Requests routed through Vite proxy to `https://edi.imotion.ai`
3. **Production Direct**: Requests go directly to `https://edi.imotion.ai/api/v1`

### EnvironmentConfiguration

Represents environment-specific configuration settings.

**Attributes**:

- `environmentName` (string, required): Environment name (`development`, `staging`, `production`)
- `envFile` (string, required): Environment file path (e.g., `.env.development`)
- `variables` (object, required): Key-value pairs of environment variables
- `loadedAt` (timestamp, optional): When configuration was loaded

**Validation Rules**:

- `environmentName` must match Vite mode
- `envFile` must exist and be readable
- `variables` must contain required keys: `VITE_NITRO_MOCK`, `VITE_GLOB_API_URL`

## State Transitions

### Configuration State Machine

```
[Initial State: Mock Enabled]
  ↓ (Set VITE_NITRO_MOCK=false)
[Mock Disabled, Proxy Configured]
  ↓ (Application Restart)
[Active: Using Real Backend]
  ↓ (Set VITE_NITRO_MOCK=true)
[Mock Re-enabled]
```

**State Descriptions**:

1. **Initial State: Mock Enabled**: Default state, mock service running on port 5320
2. **Mock Disabled, Proxy Configured**: Environment variables set, proxy target updated
3. **Active: Using Real Backend**: Application running with real backend integration
4. **Mock Re-enabled**: Configuration reverted, mock service available again

## Relationships

### BackendServiceConfiguration → ApiRequestRouting

- One configuration determines routing behavior for all API requests
- Configuration change affects all subsequent API requests
- Routing type depends on `mockEnabled` and environment

### EnvironmentConfiguration → BackendServiceConfiguration

- Environment configuration provides values for backend service configuration
- Multiple environments can have different backend URLs
- Configuration is loaded at application startup

## Data Flow

### Configuration Loading Flow

```
1. Application starts
   → Vite reads .env.development or .env.production
   → loadAndConvertEnv() processes environment variables
   → BackendServiceConfiguration created

2. Vite proxy configuration
   → vite.config.mts reads proxy settings
   → Proxy target set to https://edi.imotion.ai
   → No path rewriting (preserves /api/v1)

3. API client initialization
   → useAppConfig() reads VITE_GLOB_API_URL (/api/v1)
   → createRequestClient(apiURL) sets base URL to relative path
   → All API requests use configured relative path
```

### Request Routing Flow

```
Development Mode:
1. Application makes request to /api/v1/endpoint
2. Vite proxy intercepts /api requests
3. Proxy forwards to https://edi.imotion.ai/api/v1/endpoint
4. Backend processes request and returns response
5. Proxy forwards response back to application

Production Mode:
1. Application makes request using relative path `/api/v1/endpoint`
2. Reverse proxy (e.g., nginx) routes `/api/v1` to `https://edi.imotion.ai/api/v1`
3. Request goes to `https://edi.imotion.ai/api/v1/endpoint`
4. Backend processes request and returns response
5. Response returned directly to application
```

## Validation Rules

### Frontend Validation

- **URL Format**: Must validate backend base URL is valid HTTPS URL (without `/api/v1` suffix)
- **Prefix Check**: Must ensure API prefix `/api/v1` is used
- **Relative Path**: Must ensure `VITE_GLOB_API_URL` is a relative path starting with `/`
- **Environment Check**: Must verify environment variables are set correctly
- **Field Preservation**: Must preserve existing `.env` file fields when updating

### Runtime Validation

- **Connectivity**: Application should handle backend unavailability gracefully
- **Error Handling**: Network errors should display appropriate messages
- **Fallback**: Consider fallback behavior if backend is unavailable

## Data Persistence

### Client-Side (Browser)

- **No Persistence Required**: Configuration is build-time, not runtime
- **Environment Variables**: Loaded at build/start time, not stored in browser

### Configuration Files

- **`.env.development`**: Development environment configuration
- **`.env.production`**: Production environment configuration
- **`.env.local`**: Local overrides (git-ignored)

## Security Considerations

1. **HTTPS Only**: Backend URL must use HTTPS in production
2. **Environment Variables**: Sensitive URLs should not be hardcoded
3. **CORS**: Backend must support CORS for browser requests (or use proxy)
4. **Authentication**: Existing authentication mechanisms work with real backend
