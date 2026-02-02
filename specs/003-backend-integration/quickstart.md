# Quickstart: Backend Service Integration Implementation

**Feature**: Backend Service Integration  
**Date**: 2024-12-04

## Overview

This guide provides step-by-step instructions for configuring the application to connect to the real backend service at `https://edi.imotion.ai` and disabling the mock service.

## Prerequisites

- Backend service base URL: `https://edi.imotion.ai`
- API prefix: `/api/v1` (common prefix for all endpoints)
- Backend service is accessible and running
- Development environment with Vite configured

## Implementation Steps

### Step 1: Disable Mock Service

**File**: `.env.development` (project root)

Add or update the environment variable to disable mock service:

```bash
# Disable Nitro mock service
VITE_NITRO_MOCK=false
```

**Note**: If `.env.development` doesn't exist, create it in the project root directory.

### Step 2: Configure Backend API URL

**File**: `.env.development` (project root)

Add or update the environment variable for backend API URL (relative path):

```bash
# Backend service API URL (relative path)
VITE_GLOB_API_URL=/api/v1
```

**Important**: When updating `.env.development`, preserve existing fields (e.g., `VITE_DEVTOOLS`). Only add or modify the required fields.

**Complete `.env.development` example** (preserving existing fields):

```bash
# Existing fields (preserve these)
# VITE_DEVTOOLS=...

# Disable Nitro mock service
VITE_NITRO_MOCK=false

# Backend service API URL (relative path)
VITE_GLOB_API_URL=/api/v1
```

### Step 3: Update Vite Proxy Configuration

**File**: `apps/web-antd/vite.config.mts`

Update the proxy target to point to the real backend service:

```typescript
import { defineConfig } from '@vben/vite-config';

export default defineConfig(async () => {
  return {
    application: {},
    vite: {
      server: {
        proxy: {
          '/api': {
            changeOrigin: true,
            // No rewrite - preserves /api/v1 prefix
            target: 'https://edi.imotion.ai',
            ws: true,
          },
        },
      },
    },
  };
});
```

**Key Changes**:

- Changed `target` from `'http://localhost:5320/api'` to `'https://edi.imotion.ai'`
- Removed `rewrite` function (no path rewriting needed)
- Kept `changeOrigin: true` for proper host header
- Kept `ws: true` for WebSocket support

### Step 4: Configure Production Environment (Optional)

**File**: `.env.production` (project root)

For production builds, configure the API URL (relative path):

```bash
# Backend service API URL for production (relative path)
VITE_GLOB_API_URL=/api/v1
```

**Important**: When updating `.env.production`, preserve existing fields. Only add or modify the required fields.

**Note**: Mock service is automatically disabled in production builds. In production, the relative path `/api/v1` can be configured via reverse proxy (e.g., nginx) to point to `https://edi.imotion.ai/api/v1`.

### Step 5: Restart Development Server

After making configuration changes, restart the development server:

```bash
# Stop the current server (Ctrl+C)
# Then restart
pnpm dev
```

**Verification**:

- Mock service should not start (no "Nitro Mock Server" message in console)
- API requests should route to `https://edi.imotion.ai`
- Check browser network tab to verify request URLs

### Step 6: Verify Backend Connectivity

1. **Open Browser Developer Tools**: Press F12 or right-click → Inspect
2. **Go to Network Tab**: Monitor network requests
3. **Perform an Action**: Trigger an API request (e.g., login, fetch data)
4. **Verify Request URL**: Should show `https://edi.imotion.ai/api/v1/...`
5. **Check Response**: Should receive response from real backend

**Expected Behavior**:

- Requests go to `/api/v1/endpoint` (proxied to `https://edi.imotion.ai/api/v1/endpoint` in development)
- No requests to `http://localhost:5320` (mock service)
- Responses come from real backend service

## Troubleshooting

### Mock Service Still Running

**Problem**: Mock service continues to run after setting `VITE_NITRO_MOCK=false`

**Solution**:

1. Verify `.env.development` file is in project root (not in `apps/web-antd/`)
2. Check that `VITE_NITRO_MOCK=false` (not `VITE_NITRO_MOCK=0` or other values)
3. Restart development server completely
4. Check console for "Nitro Mock Server" message (should not appear)

### CORS Errors

**Problem**: Browser shows CORS errors when making API requests

**Solution**:

1. Verify proxy configuration is correct in `vite.config.mts`
2. Ensure `changeOrigin: true` is set in proxy config
3. Check that requests are going through proxy (should show `/api` in URL)
4. In production, ensure backend supports CORS for your domain

### API Requests Going to Wrong URL

**Problem**: Requests still going to mock service or wrong backend URL

**Solution**:

1. Verify `VITE_GLOB_API_URL` is set correctly in `.env.development`
2. Check that proxy target is `https://edi.imotion.ai` (not `http://localhost:5320`)
3. Clear browser cache and restart development server
4. Check network tab to see actual request URLs

### Backend Service Unavailable

**Problem**: Backend service is not accessible or returns errors

**Solution**:

1. Verify backend service is running and accessible
2. Test backend URL directly in browser: `https://edi.imotion.ai/api/v1`
3. Check network connectivity and firewall settings
4. Verify backend service supports the required endpoints
5. Check backend service logs for errors

## Re-enabling Mock Service

To re-enable mock service for development:

1. **Update `.env.development`**:

   ```bash
   VITE_NITRO_MOCK=true
   # Or remove the line (defaults to true)
   ```

2. **Restore Proxy Configuration** (if needed):

   ```typescript
   target: 'http://localhost:5320/api',
   rewrite: (path) => path.replace(/^\/api/, ''),
   ```

3. **Restart Development Server**

## Configuration Summary

### Development Environment

```bash
# .env.development
VITE_NITRO_MOCK=false
VITE_GLOB_API_URL=/api/v1
```

### Production Environment

```bash
# .env.production
VITE_GLOB_API_URL=/api/v1
```

### Vite Proxy Configuration

```typescript
// apps/web-antd/vite.config.mts
proxy: {
  '/api': {
    changeOrigin: true,
    target: 'https://edi.imotion.ai',
    ws: true,
  },
}
```

## Validation Checklist

- [ ] `VITE_NITRO_MOCK=false` set in `.env.development`
- [ ] `VITE_GLOB_API_URL=/api/v1` set in `.env.development` (relative path)
- [ ] Existing `.env` file fields preserved (e.g., `VITE_DEVTOOLS`)
- [ ] Vite proxy target updated to `https://edi.imotion.ai`
- [ ] Vite proxy rewrite removed (no path rewriting)
- [ ] Development server restarted
- [ ] Mock service not running (no console message)
- [ ] API requests routing to `/api/v1/endpoint` (proxied to `https://edi.imotion.ai/api/v1/endpoint`)
- [ ] Backend responses received successfully
- [ ] No CORS errors in browser console
- [ ] Network tab shows correct request URLs

## Next Steps

After successful configuration:

1. Test all API endpoints to ensure they work with real backend
2. Verify authentication flow works correctly
3. Test error handling with real backend responses
4. Update documentation if needed
5. Deploy to staging/production environments
