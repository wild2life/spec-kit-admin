# Research: Optimize Audit Modules Code Reuse

**Date**: 2025-01-27  
**Feature**: Optimize Audit Modules Code Reuse

## Research Findings

### 1. Component vs Composable Approach

**Decision**: Use composable approach (`useAuditLog`) as the primary abstraction, with optional shared component wrapper if needed.

**Rationale**:

- Composables provide more flexibility for module-specific customizations
- Easier to test and maintain than large components
- Allows modules to use the composable directly or wrap it in their own component
- Follows Vue 3 Composition API best practices
- Can be incrementally adopted (modules can migrate one at a time)

**Implementation**:

- Create `useAuditLog` composable in `apps/web-antd/src/composables/useAuditLog/`
- Composable accepts module configuration (endpoint, i18n prefix)
- Returns reactive state and methods for form, grid, and JSON editor
- Modules import and use the composable in their view components

**Alternatives considered**:

- Shared component approach: Rejected - less flexible, harder to customize per module
- Mixin approach: Rejected - Vue 3 discourages mixins in favor of composables
- Utility functions only: Rejected - need reactive state management for forms and tables

### 2. API Endpoint Pattern

**Decision**: Create shared API utility function that accepts endpoint as parameter.

**Rationale**:

- All modules use the same API pattern: `/edi/{endpoint}/audits`
- Endpoint values are defined in `ENDPOINT_OPTIONS` constant
- Shared function reduces code duplication across module API files
- Type-safe with TypeScript generics

**Implementation**:

- Create `getAuditsApi(endpoint: string, params: QueryParams)` in `apps/web-antd/src/api/common/audits.ts`
- Function constructs URL as `/edi/${endpoint}/audits`
- Uses existing `requestClient` from `#/api/request`
- Returns typed `ApiTableResponse<AuditRecord>`
- Module-specific API files can optionally wrap this function for backward compatibility

**API Structure**:

```typescript
export async function getAuditsApi(
  endpoint: string,
  params: AuditQueryParams,
): Promise<ApiTableResponse<AuditRecord>>;
```

**Alternatives considered**:

- Keep module-specific API files: Rejected - defeats purpose of reducing duplication
- Dynamic endpoint resolution: Rejected - endpoint should be explicit configuration

### 3. Search Form Configuration

**Decision**: Standardize search form configuration in composable with consistent field structure.

**Rationale**:

- All modules use identical search filters: user (ApiSelect), status (Select), time range (RangePicker)
- User specified: ApiSelect with `getUsersApi`, Select with success/failure options, RangePicker for time range
- Status options are already defined in `REVIEW_LOG_STATUS_OPTIONS` constant
- Form configuration can be generated from module i18n prefix

**Form Fields**:

- `user_id`: ApiSelect component, API: `getUsersApi`
- `status`: Select component, options: `REVIEW_LOG_STATUS_OPTIONS` (success/failure)
- `timeRange`: RangePicker component, maps to `created_at_from` and `created_at_to`

**Implementation**:

- Composable generates form schema from i18n prefix
- Uses `fieldMappingTime` to map `timeRange` to `created_at_from` and `created_at_to`
- All form options are consistent across modules

**Alternatives considered**:

- Per-module form configuration: Rejected - all forms are identical, no need for customization
- Dynamic form generation from API: Rejected - form structure is static and known

### 4. Table Column Configuration

**Decision**: Standardize table columns in composable, all modules use identical column structure.

**Rationale**:

- All modules display the same audit record fields: id, user_id, username, status, endpoint, payload, response, created_at, updated_at
- Only difference is i18n key prefix for column titles
- Columns can be generated from module i18n prefix
- Payload and response columns use slots for "View JSON" buttons

**Table Columns**:

- id, user_id, username (formatted from user object), status, endpoint, payload (slot), response (slot), created_at, updated_at

**Implementation**:

- Composable generates column configuration from i18n prefix
- Payload and response columns use `slots: { default: 'payload' }` and `slots: { default: 'response' }`
- Modules provide slot templates for payload/response cells
- Column titles use pattern: `$t('{modulePrefix}.table.{fieldName}')`

**Alternatives considered**:

- Per-module column configuration: Rejected - all columns are identical except i18n keys
- Dynamic column discovery: Rejected - column structure is static and known

### 5. Dynamic Table Column Generation for payload.list

**Decision**: Extract dynamic table column generation logic into shared utility function.

**Rationale**:

- Multiple modules already have identical `generateTableColumnsFromData` function
- Logic extracts all unique fields from `payload.list` array items
- Uses i18n translations with fallback to field names
- Should be reusable across all modules

**Implementation**:

- Create `generateTableColumnsFromPayloadList(payloadData: any, i18nPrefix: string)` utility function
- Function extracts `payload.list` array
- Collects all unique keys from all items in the array
- Generates column configuration with i18n translations using pattern: `{i18nPrefix}.table.{fieldName}`
- Returns empty array if payload.list is empty or invalid

**Function Signature**:

```typescript
function generateTableColumnsFromPayloadList(
  payloadData: any,
  i18nPrefix: string,
): Array<{
  dataIndex: string;
  key: string;
  title: string;
  ellipsis: boolean;
  width: number;
}>;
```

**Alternatives considered**:

- Per-module column generation: Rejected - logic is identical, should be shared
- Static column configuration: Rejected - payload.list structure varies by module and record

### 6. JSON Editor Integration

**Decision**: Use existing JsonEditor component with dynamic table column support.

**Rationale**:

- JsonEditor component already exists and supports `table-field` and `table-columns` props
- Component supports both JSON editor view and table view
- Dynamic columns are passed via `table-columns` prop
- Drawer integration using VbenDrawer is already implemented

**Implementation**:

- Composable manages JSON editor state (editingJson, editingField, editingRecord, dynamicTableColumns)
- `openJsonEditor` function handles parsing payload/response and generating dynamic columns
- For payload field: generates dynamic columns and passes to JsonEditor
- For response field: no table view, only JSON editor
- Uses existing VbenDrawer for popup display

**Alternatives considered**:

- Custom JSON viewer: Rejected - existing component works well
- Separate table component: Rejected - JsonEditor already supports table view

### 7. Module Configuration Interface

**Decision**: Define simple configuration interface for module-specific settings.

**Rationale**:

- Each module needs: endpoint identifier, i18n key prefix
- Configuration should be minimal (target: ≤10 lines per module)
- Type-safe with TypeScript interface

**Configuration Interface**:

```typescript
interface AuditModuleConfig {
  /** API endpoint identifier (e.g., 'supplierBom', 'supplierProProcessEquipment') */
  endpoint: string;
  /** i18n key prefix for translations (e.g., 'bomMasterData', 'processEquipment') */
  i18nPrefix: string;
  /** Optional: Custom slot renderers for table cells */
  slots?: {
    payload?: (record: AuditRecord) => VNode;
    response?: (record: AuditRecord) => VNode;
  };
}
```

**Usage Example**:

```typescript
const config: AuditModuleConfig = {
  endpoint: 'supplierBom',
  i18nPrefix: 'bomMasterData',
};
const { formOptions, gridOptions, openJsonEditor, ... } = useAuditLog(config);
```

**Alternatives considered**:

- Complex configuration object: Rejected - keep it simple, only essential settings
- No configuration, auto-detect: Rejected - explicit is better than implicit

### 8. Slot Support for Table Customization

**Decision**: Support slot-based customization through composable return values and Vue slots.

**Rationale**:

- User requirement: "支持slot显示表格内容"
- Some modules may need custom cell rendering
- Vue slots are the standard way to customize component content
- Composable can expose slot names that modules can use

**Implementation**:

- Composable returns slot names for payload and response columns
- Modules provide slot templates in their view components
- Default slot implementation shows "View JSON" button
- Modules can override slots for custom rendering

**Slot Structure**:

```vue
<template>
  <Grid>
    <template #payload="{ row }">
      <!-- Custom payload cell rendering -->
    </template>
    <template #response="{ row }">
      <!-- Custom response cell rendering -->
    </template>
  </Grid>
</template>
```

**Alternatives considered**:

- Render function approach: Rejected - Vue slots are more idiomatic
- No customization support: Rejected - user explicitly requested slot support

### 9. Code Comments and Documentation

**Decision**: Add comprehensive comments to shared composable and utilities explaining purpose, usage, and extension points.

**Rationale**:

- User requirement: "添加注释"
- Shared code needs clear documentation for maintainability
- Comments should explain configuration options and how to extend for new modules
- Follow JSDoc conventions for TypeScript

**Implementation**:

- Add JSDoc comments to all exported functions and types
- Document configuration interface with examples
- Add inline comments explaining complex logic
- Include usage examples in comments
- Document extension points for future modules

**Alternatives considered**:

- Minimal comments: Rejected - user explicitly requested comments
- External documentation only: Rejected - inline comments are more accessible

### 10. Migration Strategy

**Decision**: Incremental migration - refactor modules one at a time, maintaining backward compatibility.

**Rationale**:

- Reduces risk of breaking existing functionality
- Allows testing each module individually
- Can roll back individual modules if issues arise
- Maintains existing API files for backward compatibility during transition

**Migration Steps**:

1. Create shared composable and API utility
2. Migrate one module as proof of concept
3. Test thoroughly
4. Migrate remaining modules one by one
5. Remove duplicate code after all modules migrated

**Alternatives considered**:

- Big bang migration: Rejected - too risky, harder to debug issues
- Keep old code: Rejected - defeats purpose of reducing duplication
