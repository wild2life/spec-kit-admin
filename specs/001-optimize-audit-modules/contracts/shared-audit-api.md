# Shared Audit API Contract

**Location**: `apps/web-antd/src/api/common/audits.ts`  
**Purpose**: Shared utility function for making audit API calls across all modules

## Function Signature

```typescript
/**
 * Get audit log records for a specific endpoint
 * @param endpoint - API endpoint identifier (e.g., 'supplierBom')
 * @param params - Query parameters for filtering and pagination
 * @returns Paginated list of audit records
 */
export async function getAuditsApi(
  endpoint: string,
  params: AuditQueryParams,
): Promise<ApiTableResponse<AuditRecord>>;
```

## Parameters

### endpoint

- **Type**: `string`
- **Required**: Yes
- **Description**: API endpoint identifier that determines which module's audit logs to fetch
- **Example Values**: `'supplierBom'`, `'supplierProProcessEquipment'`, `'supplierEmployee'`
- **Validation**: Should be a value from `ENDPOINT_OPTIONS` constant (warning if not found, but function still works)

### params

- **Type**: `AuditQueryParams`
- **Required**: Yes
- **Description**: Query parameters for filtering and pagination

**AuditQueryParams Interface**:

```typescript
interface AuditQueryParams {
  page?: number; // Page number (default: 1, minimum: 1)
  limit?: number; // Records per page (default: 10, minimum: 1, maximum: 100)
  user_id?: string | null; // Filter by user ID
  status?: string | null; // Filter by status ('success' or 'failure')
  created_at_from?: string | null; // Filter from date/time (YYYY-MM-DD HH:mm:ss)
  created_at_to?: string | null; // Filter to date/time (YYYY-MM-DD HH:mm:ss)
}
```

## Return Value

- **Type**: `Promise<ApiTableResponse<AuditRecord>>`
- **Description**: Paginated response containing total count and list of audit records

**ApiTableResponse Interface**:

```typescript
interface ApiTableResponse<AuditRecord> {
  total: number; // Total number of records matching query
  list: AuditRecord[]; // Array of audit records for current page
}
```

**AuditRecord Interface**:

```typescript
interface AuditRecord {
  id: number; // Unique identifier
  updated_at: string; // ISO 8601 timestamp
  created_at: string; // ISO 8601 timestamp
  user_id: number; // User ID
  user: User; // User object (nickname, username, etc.)
  status: string; // 'success' or 'failure'
  endpoint: string; // Endpoint identifier
  payload: Record<string, unknown>; // Request payload (may contain 'list' field)
  response: Record<string, unknown>; // API response
}
```

## API Endpoint

The function constructs the API URL as:

```
GET /edi/{endpoint}/audits
```

Where `{endpoint}` is the provided endpoint parameter.

## Example Usage

```typescript
import { getAuditsApi } from '#/api/common/audits';

// Fetch audit logs for BOM Master Data
const response = await getAuditsApi('supplierBom', {
  page: 1,
  limit: 10,
  user_id: '123',
  status: 'success',
  created_at_from: '2025-01-01 00:00:00',
  created_at_to: '2025-01-31 23:59:59',
});

console.log(`Total records: ${response.total}`);
console.log(`Current page records: ${response.list.length}`);
```

## Error Handling

The function uses the existing `requestClient` which handles:

- Network errors
- HTTP error responses
- Request timeouts

Errors are propagated to the caller. Callers should handle errors appropriately:

```typescript
try {
  const response = await getAuditsApi(endpoint, params);
  // Handle success
} catch (error) {
  console.error('Failed to fetch audits:', error);
  // Handle error (show user-friendly message, etc.)
}
```

## Implementation Details

- Uses `requestClient.get()` from `#/api/request`
- Constructs URL dynamically: `/edi/${endpoint}/audits`
- Passes params as query string parameters
- Returns typed response using TypeScript generics
- No caching - always makes fresh API call

## Migration Notes

Module-specific API files can optionally wrap this function for backward compatibility:

```typescript
// Before (module-specific)
export async function getBomAuditsApi(params: QueryParams) {
  return requestClient.get<ApiTableResponse<AuditRecord>>(
    '/edi/supplierBom/audits',
    { params },
  );
}

// After (using shared function)
export async function getBomAuditsApi(params: QueryParams) {
  return getAuditsApi('supplierBom', params);
}
```

This allows gradual migration without breaking existing code.
