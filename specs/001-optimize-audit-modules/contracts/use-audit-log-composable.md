# useAuditLog Composable API Contract

**Location**: `apps/web-antd/src/composables/useAuditLog/index.ts`  
**Purpose**: Shared composable for audit log functionality used by all audit modules

## Composable Signature

```typescript
/**
 * Composable for audit log functionality
 * Provides form configuration, grid configuration, and JSON editor functionality
 * @param config - Module configuration (endpoint, i18n prefix, optional slots)
 * @returns Composable return object with form, grid, and editor functionality
 */
export function useAuditLog(config: AuditModuleConfig): UseAuditLogReturn;
```

## Parameters

### config

- **Type**: `AuditModuleConfig`
- **Required**: Yes
- **Description**: Module-specific configuration

**AuditModuleConfig Interface**:

```typescript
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
```

## Return Value

- **Type**: `UseAuditLogReturn`
- **Description**: Object containing reactive state and methods for form, grid, and JSON editor

**UseAuditLogReturn Interface**:

```typescript
interface UseAuditLogReturn {
  // Form configuration for search filters
  formOptions: VbenFormProps;

  // Grid configuration for table
  gridOptions: VxeTableGridOptions<AuditRecord>;

  // JSON editor state and methods
  editingJson: Ref<string | null>;
  editingField: Ref<'payload' | 'response' | null>;
  editingRecord: Ref<AuditRecord | null>;
  dynamicTableColumns: Ref<Array<TableColumnConfig>>;
  openJsonEditor: (record: AuditRecord, field: 'payload' | 'response') => void;

  // Drawer API
  drawerApi: DrawerApi;

  // Grid API (from useVbenVxeGrid)
  gridApi: VxeGridApi;
}
```

## Form Configuration

The composable generates `formOptions` with the following schema:

1. **User Filter** (ApiSelect)
   - Component: `ApiSelect`
   - API: `getUsersApi`
   - Field: `user_id`
   - Label: `$t('{i18nPrefix}.filters.user')`

2. **Status Filter** (Select)
   - Component: `Select`
   - Options: `REVIEW_LOG_STATUS_OPTIONS` (success/failure)
   - Field: `status`
   - Label: `$t('{i18nPrefix}.filters.status')`

3. **Time Range** (RangePicker)
   - Component: `RangePicker`
   - Field: `timeRange`
   - Maps to: `created_at_from` and `created_at_to`
   - Label: `$t('{i18nPrefix}.filters.timeRange')`

## Grid Configuration

The composable generates `gridOptions` with the following columns:

1. `id` - Record ID
2. `user_id` - User ID
3. `user` - Username (formatted from user object)
4. `status` - Status
5. `endpoint` - Endpoint identifier
6. `payload` - Payload (slot: 'payload')
7. `response` - Response (slot: 'response')
8. `created_at` - Created timestamp (formatted)
9. `updated_at` - Updated timestamp (formatted)

All column titles use i18n pattern: `$t('{i18nPrefix}.table.{fieldName}')`

## JSON Editor Functionality

### openJsonEditor

Opens the JSON editor drawer for viewing payload or response content.

**Signature**:

```typescript
function openJsonEditor(
  record: AuditRecord,
  field: 'payload' | 'response',
): void;
```

**Behavior**:

- Sets `editingRecord` to the provided record
- Sets `editingField` to 'payload' or 'response'
- Parses and stringifies the field value → `editingJson`
- If field is 'payload' and contains 'list', generates dynamic table columns
- Opens the drawer with appropriate title

### Dynamic Table Columns

When viewing payload with `list` field:

- Extracts all unique keys from all items in `payload.list`
- Generates column configuration for each key
- Uses i18n pattern: `$t('{i18nPrefix}.table.{fieldName}')` for column titles
- Falls back to field name if i18n key not found

## Example Usage

```vue
<script setup lang="ts">
import { useAuditLog } from '#/composables/useAuditLog';
import { Page, useVbenDrawer } from '@vben/common-ui';
import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { defineAsyncComponent } from 'vue';
import { Button } from 'ant-design-vue';

const JsonEditor = defineAsyncComponent(() =>
  import('#/components/json-editor').then((module) => module.JsonEditor),
);

// Configure composable for this module
const {
  formOptions,
  gridOptions,
  openJsonEditor,
  editingJson,
  editingField,
  dynamicTableColumns,
  drawerApi,
} = useAuditLog({
  endpoint: 'supplierBom',
  i18nPrefix: 'bomMasterData',
});

const [Grid] = useVbenVxeGrid({
  formOptions,
  gridOptions,
});

const tableColumns = computed(() => dynamicTableColumns.value);
</script>

<template>
  <Page auto-content-height>
    <Grid>
      <template #payload="{ row }">
        <Button
          type="link"
          size="small"
          @click="openJsonEditor(row, 'payload')"
        >
          View JSON
        </Button>
      </template>
      <template #response="{ row }">
        <Button
          type="link"
          size="small"
          @click="openJsonEditor(row, 'response')"
        >
          View JSON
        </Button>
      </template>
    </Grid>

    <Drawer :footer="false" content-class="p-0" class="w-[80%]">
      <Suspense>
        <JsonEditor
          v-if="editingField && editingJson !== null"
          :model-value="editingJson"
          :show-fullscreen="true"
          :readonly="true"
          :table-field="editingField === 'payload' ? 'list' : ''"
          :table-columns="editingField === 'payload' ? tableColumns : undefined"
        />
      </Suspense>
    </Drawer>
  </Page>
</template>
```

## Dependencies

- `useVbenVxeGrid` - For table functionality
- `useVbenDrawer` - For JSON editor drawer
- `getUsersApi` - For user filter
- `getAuditsApi` - For fetching audit records
- `REVIEW_LOG_STATUS_OPTIONS` - For status filter options
- `$t` - i18n translation function
- `dayjs` - For date formatting

## State Management

The composable manages the following reactive state:

- `editingJson`: Current JSON content being viewed
- `editingField`: Which field is being viewed ('payload' or 'response')
- `editingRecord`: The audit record being viewed
- `dynamicTableColumns`: Generated table columns for payload.list

All state is reset when the drawer is closed.

## Error Handling

- API errors are handled by the grid's proxyConfig error handling
- JSON parsing errors are handled gracefully (displays raw string)
- Missing i18n keys fall back to field names
- Empty payload.list arrays return empty column array

## Extension Points

Modules can customize behavior through:

1. **Configuration**: Provide different endpoint and i18n prefix
2. **Slots**: Override default payload/response cell rendering (future enhancement)
3. **Grid Options**: Access to gridOptions for additional customization if needed
