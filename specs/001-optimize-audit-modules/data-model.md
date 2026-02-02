# Data Model: Optimize Audit Modules Code Reuse

**Feature**: Optimize Audit Modules Code Reuse  
**Date**: 2025-01-27

## Overview

This feature refactors audit log modules to use shared components and utilities. The data model focuses on the configuration and state management structures needed for the shared composable approach.

## Core Entities

### AuditModuleConfig

Configuration object passed to the shared composable to customize behavior for each module.

**Fields**:

- `endpoint` (string, required): API endpoint identifier (e.g., 'supplierBom', 'supplierProProcessEquipment')
  - Must match a value from `ENDPOINT_OPTIONS` constant
  - Used to construct API URL: `/edi/{endpoint}/audits`
- `i18nPrefix` (string, required): i18n key prefix for translations (e.g., 'bomMasterData', 'processEquipment')
  - Used for form labels: `{i18nPrefix}.filters.{fieldName}`
  - Used for table columns: `{i18nPrefix}.table.{fieldName}`
  - Used for drawer titles: `{i18nPrefix}.table.{fieldName}`
- `slots` (object, optional): Custom slot renderers for table cells
  - `payload` (function, optional): Custom renderer for payload column cells
  - `response` (function, optional): Custom renderer for response column cells

**Validation Rules**:

- `endpoint` must be a non-empty string
- `i18nPrefix` must be a non-empty string
- `endpoint` should exist in `ENDPOINT_OPTIONS` (warning if not found)

**Example**:

```typescript
const config: AuditModuleConfig = {
  endpoint: 'supplierBom',
  i18nPrefix: 'bomMasterData',
};
```

### AuditRecord

Represents a single audit log entry returned by the API. This type is already defined in `apps/web-antd/src/api/common/types.ts` and is reused.

**Fields** (from existing type definition):

- `id` (number): Unique identifier for the audit record
- `updated_at` (string): ISO 8601 timestamp of last update
- `created_at` (string): ISO 8601 timestamp of creation
- `user_id` (number): ID of the user who performed the action
- `user` (User object): User information (nickname, username, etc.)
- `status` (string): Status of the audit record ('success' or 'failure')
- `endpoint` (string): API endpoint identifier (e.g., 'supplierBom')
- `payload` (Record<string, unknown>): Request payload data
  - May contain `list` field (array) for structured data
  - Structure varies by module
- `response` (Record<string, unknown>): API response data
  - Structure varies by module

**Validation Rules**:

- All fields are required in API response
- `payload` and `response` are objects (may be empty)
- `payload.list` is optional array when present

### ApiTableResponse<AuditRecord>

Paginated API response structure. Already defined in `apps/web-antd/src/api/common/types.ts`.

**Fields**:

- `total` (number): Total number of records matching the query
- `list` (AuditRecord[]): Array of audit records for the current page

**Validation Rules**:

- `total` must be >= 0
- `list` must be an array (may be empty)
- `list.length` should be <= page limit

### AuditQueryParams

Query parameters for fetching audit records. Extends `FilterCriteria` from common types.

**Fields** (from FilterCriteria):

- `page` (number, optional): Page number (default: 1, minimum: 1)
- `limit` (number, optional): Records per page (default: 10, minimum: 1, maximum: 100)
- `user_id` (string | null, optional): Filter by user ID
- `status` (string | null, optional): Filter by status ('success' or 'failure')
- `created_at_from` (string | null, optional): Filter records created from this date/time (format: YYYY-MM-DD HH:mm:ss)
- `created_at_to` (string | null, optional): Filter records created up to this date/time (format: YYYY-MM-DD HH:mm:ss)

**Validation Rules**:

- `page` must be >= 1
- `limit` must be between 1 and 100
- `created_at_from` must be valid date/time string if provided
- `created_at_to` must be valid date/time string if provided
- `created_at_to` should be >= `created_at_from` if both provided

### JsonEditorState

State managed by the composable for JSON editor drawer functionality.

**Fields**:

- `editingJson` (string | null): JSON content to display in editor (stringified)
- `editingField` ('payload' | 'response' | null): Which field is being edited
- `editingRecord` (AuditRecord | null): The audit record being viewed
- `dynamicTableColumns` (Array<any>): Dynamically generated table columns for payload.list

**State Transitions**:

- Initial: All fields null/empty
- Opening payload: `editingField = 'payload'`, `editingJson = stringified payload`, `dynamicTableColumns = generated columns`
- Opening response: `editingField = 'response'`, `editingJson = stringified response`, `dynamicTableColumns = []`
- Closing: All fields reset to initial state

### TableColumnConfig

Configuration for a single table column (used for dynamic column generation).

**Fields**:

- `dataIndex` (string): Field name in the data object
- `key` (string): Unique key for the column (usually same as dataIndex)
- `title` (string): Column header text (i18n translated or field name)
- `ellipsis` (boolean): Whether to show ellipsis for long text (default: true)
- `width` (number): Column width in pixels (default: 150)

**Validation Rules**:

- `dataIndex` and `key` must be non-empty strings
- `title` must be non-empty string
- `width` should be > 0

## Relationships

### AuditModuleConfig → AuditRecord

- One configuration can display many audit records
- Configuration determines which endpoint to query for records
- Configuration determines i18n keys for displaying record fields

### AuditRecord → JsonEditorState

- One audit record can be viewed in JSON editor (payload or response)
- JsonEditorState holds reference to the record being viewed
- Dynamic columns are generated from the record's payload.list

### AuditQueryParams → ApiTableResponse<AuditRecord>

- Query parameters determine which records are returned
- Response contains paginated list of matching records
- Total count indicates how many records match the query (across all pages)

## Data Flow

### Fetching Audit Records

1. User applies search filters (user_id, status, time range)
2. Form values are converted to `AuditQueryParams`
3. API call: `getAuditsApi(endpoint, params)` → `ApiTableResponse<AuditRecord>`
4. Response is used to populate table via `useVbenVxeGrid`

### Viewing JSON Content

1. User clicks "View JSON" on payload/response column
2. `openJsonEditor(record, field)` is called
3. Record field is parsed and stringified → `editingJson`
4. If field is 'payload' and contains 'list', dynamic columns are generated
5. JsonEditor component displays content with optional table view

### Dynamic Column Generation

1. Extract `payload.list` from payload data
2. Collect all unique keys from all items in the array
3. For each key, generate column config with i18n translation
4. Return array of `TableColumnConfig` objects
5. Pass to JsonEditor component via `table-columns` prop

## Type Definitions

```typescript
/**
 * Configuration for an audit module
 */
interface AuditModuleConfig {
  /** API endpoint identifier (e.g., 'supplierBom') */
  endpoint: string;
  /** i18n key prefix (e.g., 'bomMasterData') */
  i18nPrefix: string;
  /** Optional custom slot renderers */
  slots?: {
    payload?: (record: AuditRecord) => VNode;
    response?: (record: AuditRecord) => VNode;
  };
}

/**
 * Query parameters for audit API
 */
interface AuditQueryParams extends FilterCriteria {
  page?: number;
  limit?: number;
  user_id?: string | null;
  status?: string | null;
  created_at_from?: string | null;
  created_at_to?: string | null;
}

/**
 * State for JSON editor drawer
 */
interface JsonEditorState {
  editingJson: string | null;
  editingField: 'payload' | 'response' | null;
  editingRecord: AuditRecord | null;
  dynamicTableColumns: Array<{
    dataIndex: string;
    key: string;
    title: string;
    ellipsis: boolean;
    width: number;
  }>;
}

/**
 * Table column configuration
 */
interface TableColumnConfig {
  dataIndex: string;
  key: string;
  title: string;
  ellipsis: boolean;
  width: number;
}
```

## Constants

### ENDPOINT_OPTIONS

Defined in `apps/web-antd/src/api/modification-rules/constants.ts`.

Array of endpoint options with label and value:

```typescript
[
  { label: '...', value: 'supplierBom' },
  { label: '...', value: 'supplierProProcessEquipment' },
  // ... more endpoints
];
```

### REVIEW_LOG_STATUS_OPTIONS

Defined in `apps/web-antd/src/api/core/constants.ts`.

Array of status options:

```typescript
[
  { label: '成功', value: 'success' },
  { label: '失败', value: 'failure' },
];
```

## Validation and Error Handling

### API Response Validation

- Validate that `total` is a number >= 0
- Validate that `list` is an array
- Validate that each item in `list` matches `AuditRecord` structure
- Handle API errors gracefully with user-friendly messages

### Configuration Validation

- Validate `endpoint` is non-empty string
- Validate `i18nPrefix` is non-empty string
- Warn if `endpoint` is not found in `ENDPOINT_OPTIONS` (but don't fail)

### JSON Parsing Validation

- Handle malformed JSON in payload/response gracefully
- Display raw string if JSON parsing fails
- Validate that `payload.list` is an array before generating columns

### Dynamic Column Generation Validation

- Handle empty `payload.list` arrays (return empty column array)
- Handle `payload.list` with inconsistent field structures (collect all unique fields)
- Handle non-object items in `payload.list` (skip or handle gracefully)
