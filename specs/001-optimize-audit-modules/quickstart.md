# Quick Start: Optimize Audit Modules Code Reuse

**Feature**: Optimize Audit Modules Code Reuse  
**Date**: 2025-01-27

## Overview

This guide provides step-by-step instructions for implementing the shared audit log composable and refactoring existing audit modules to use it.

## Implementation Steps

### Step 1: Create Shared API Utility

Create `apps/web-antd/src/api/common/audits.ts`:

```typescript
import type { ApiTableResponse, AuditRecord } from './types';
import type { FilterCriteria } from './types';
import { requestClient } from '#/api/request';

export interface AuditQueryParams extends FilterCriteria {
  page?: number;
  limit?: number;
  user_id?: string | null;
  status?: string | null;
  created_at_from?: string | null;
  created_at_to?: string | null;
}

/**
 * Get audit log records for a specific endpoint
 * @param endpoint - API endpoint identifier (e.g., 'supplierBom')
 * @param params - Query parameters for filtering and pagination
 * @returns Paginated list of audit records
 */
export async function getAuditsApi(endpoint: string, params: AuditQueryParams) {
  return requestClient.get<ApiTableResponse<AuditRecord>>(
    `/edi/${endpoint}/audits`,
    {
      params,
    },
  );
}
```

### Step 2: Create Dynamic Column Generation Utility

Create `apps/web-antd/src/composables/useAuditLog/utils.ts`:

```typescript
import { $t } from '#/locales';

/**
 * Generate table columns from payload.list data
 * @param payloadData - Payload data (may contain 'list' field)
 * @param i18nPrefix - i18n key prefix for translations
 * @returns Array of table column configurations
 */
export function generateTableColumnsFromPayloadList(
  payloadData: any,
  i18nPrefix: string,
): Array<{
  dataIndex: string;
  key: string;
  title: string;
  ellipsis: boolean;
  width: number;
}> {
  try {
    const parsed =
      typeof payloadData === 'string' ? JSON.parse(payloadData) : payloadData;

    if (parsed && typeof parsed === 'object' && parsed.list) {
      const listData = parsed.list;

      if (Array.isArray(listData) && listData.length > 0) {
        const allFields = new Set<string>();
        listData.forEach((item) => {
          if (item && typeof item === 'object') {
            Object.keys(item).forEach((key) => allFields.add(key));
          }
        });

        return [...allFields].map((field) => {
          const i18nKey = `${i18nPrefix}.table.${field}`;
          const translatedTitle = $t(i18nKey);
          const title = translatedTitle === i18nKey ? field : translatedTitle;

          return {
            dataIndex: field,
            key: field,
            title,
            ellipsis: true,
            width: 150,
          };
        });
      }
    }

    return [];
  } catch (error) {
    console.error('Error generating table columns from data:', error);
    return [];
  }
}
```

### Step 3: Create useAuditLog Composable

Create `apps/web-antd/src/composables/useAuditLog/index.ts`:

```typescript
import type { VbenFormProps } from '#/adapter/form';
import type { VxeTableGridOptions } from '#/adapter/vxe-table';
import type { AuditRecord } from '#/api/common';
import { computed, ref } from 'vue';
import { Page, useVbenDrawer } from '@vben/common-ui';
import dayjs from 'dayjs';
import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { getUsersApi } from '#/api';
import { REVIEW_LOG_STATUS_OPTIONS } from '#/api/core/constants';
import { getAuditsApi } from '#/api/common/audits';
import { $t } from '#/locales';
import { generateTableColumnsFromPayloadList } from './utils';

export interface AuditModuleConfig {
  endpoint: string;
  i18nPrefix: string;
  slots?: {
    payload?: (record: AuditRecord) => any;
    response?: (record: AuditRecord) => any;
  };
}

export function useAuditLog(config: AuditModuleConfig) {
  const { endpoint, i18nPrefix } = config;

  // JSON editor state
  const editingJson = ref<string | null>(null);
  const editingField = ref<'payload' | 'response' | null>(null);
  const editingRecord = ref<AuditRecord | null>(null);
  const dynamicTableColumns = ref<any[]>([]);

  const [Drawer, drawerApi] = useVbenDrawer({
    onCancel() {
      drawerApi.close();
    },
    onOpenChange(isOpen: boolean) {
      if (!isOpen) {
        editingJson.value = null;
        editingField.value = null;
        editingRecord.value = null;
        dynamicTableColumns.value = [];
      }
    },
  });

  function openJsonEditor(record: AuditRecord, field: 'payload' | 'response') {
    editingRecord.value = record;
    editingField.value = field;

    const fieldValue = record[field];
    let parsedValue: any = null;

    if (fieldValue === null || fieldValue === undefined) {
      editingJson.value = '';
      parsedValue = null;
    } else if (typeof fieldValue === 'string') {
      try {
        parsedValue = JSON.parse(fieldValue);
        editingJson.value = JSON.stringify(parsedValue, null, 2);
      } catch {
        editingJson.value = fieldValue;
        parsedValue = fieldValue;
      }
    } else {
      parsedValue = fieldValue;
      editingJson.value = JSON.stringify(fieldValue, null, 2);
    }

    dynamicTableColumns.value =
      field === 'payload' && parsedValue
        ? generateTableColumnsFromPayloadList(parsedValue, i18nPrefix)
        : [];

    drawerApi
      .setState({
        title: editingField.value
          ? $t(`${i18nPrefix}.table.${editingField.value}`)
          : '',
        class: 'w-[800px]',
      })
      .open();
  }

  const formOptions: VbenFormProps = {
    collapsed: false,
    fieldMappingTime: [['timeRange', ['created_at_from', 'created_at_to']]],
    schema: [
      {
        component: 'ApiSelect',
        componentProps: {
          allowClear: true,
          api: getUsersApi,
        },
        fieldName: 'user_id',
        label: $t(`${i18nPrefix}.filters.user`),
      },
      {
        component: 'Select',
        componentProps: {
          allowClear: true,
          options: REVIEW_LOG_STATUS_OPTIONS,
        },
        fieldName: 'status',
        label: $t(`${i18nPrefix}.filters.status`),
      },
      {
        component: 'RangePicker',
        componentProps: {
          showTime: true,
          format: 'YYYY-MM-DD HH:mm:ss',
        },
        fieldName: 'timeRange',
        label: $t(`${i18nPrefix}.filters.timeRange`),
      },
    ],
    showCollapseButton: true,
    submitOnChange: true,
    submitOnEnter: false,
  };

  const gridOptions: VxeTableGridOptions<AuditRecord> = {
    columns: [
      {
        title: $t(`${i18nPrefix}.table.id`),
        field: 'id',
        width: 80,
      },
      {
        title: $t(`${i18nPrefix}.table.userId`),
        field: 'user_id',
        width: 100,
      },
      {
        title: $t(`${i18nPrefix}.table.username`),
        field: 'user',
        formatter: ({ cellValue }) => {
          return cellValue?.username || cellValue?.nickname || '-';
        },
      },
      {
        title: $t(`${i18nPrefix}.table.status`),
        field: 'status',
      },
      {
        title: $t(`${i18nPrefix}.table.endpoint`),
        field: 'endpoint',
      },
      {
        title: $t(`${i18nPrefix}.table.payload`),
        field: 'payload',
        slots: { default: 'payload' },
      },
      {
        title: $t(`${i18nPrefix}.table.response`),
        field: 'response',
        slots: { default: 'response' },
      },
      {
        title: $t(`${i18nPrefix}.table.createdAt`),
        field: 'created_at',
        formatter: 'formatDateTime',
      },
      {
        title: $t(`${i18nPrefix}.table.updatedAt`),
        field: 'updated_at',
        formatter: 'formatDateTime',
      },
    ],
    height: 'auto',
    keepSource: true,
    pagerConfig: {
      pageSize: 10,
    },
    proxyConfig: {
      ajax: {
        query: async ({ page }, formValues) => {
          try {
            const params: Record<string, unknown> = {
              page: page.currentPage,
              limit: page.pageSize,
            };

            if (formValues.user_id) {
              params.user_id = formValues.user_id;
            }

            if (formValues.status) {
              params.status = formValues.status;
            }

            if (formValues.created_at_from) {
              params.created_at_from = dayjs(formValues.created_at_from).format(
                'YYYY-MM-DD HH:mm:ss',
              );
            }

            if (formValues.created_at_to) {
              params.created_at_to = dayjs(formValues.created_at_to).format(
                'YYYY-MM-DD HH:mm:ss',
              );
            }

            const { total, list } = await getAuditsApi(endpoint, params);
            return {
              total,
              list,
            };
          } catch (error) {
            console.error('Failed to fetch audits:', error);
            return {
              total: 0,
              list: [],
            };
          }
        },
      },
    },
    toolbarConfig: {
      custom: true,
      export: false,
      refresh: true,
      resizable: true,
      search: false,
      zoom: true,
    },
  };

  return {
    formOptions,
    gridOptions,
    editingJson,
    editingField,
    editingRecord,
    dynamicTableColumns,
    openJsonEditor,
    drawerApi,
    Drawer,
  };
}
```

### Step 4: Refactor a Module (Example: BOM Master Data)

Update `apps/web-antd/src/views/bom-master-data/audits/index.vue`:

```vue
<script lang="ts" setup>
import { computed, defineAsyncComponent } from 'vue';
import { Page } from '@vben/common-ui';
import { Button } from 'ant-design-vue';
import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { useAuditLog } from '#/composables/useAuditLog';

// Lazy load JsonEditor component
const JsonEditor = defineAsyncComponent(() =>
  import('#/components/json-editor').then((module) => module.JsonEditor),
);

// Use shared composable
const {
  formOptions,
  gridOptions,
  openJsonEditor,
  editingJson,
  editingField,
  dynamicTableColumns,
  drawerApi,
  Drawer,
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
  <Page auto-content-height class="bom-master-data-audits">
    <Grid>
      <template #payload="{ row }">
        <Button
          type="link"
          size="small"
          @click="openJsonEditor(row, 'payload')"
        >
          {{ 'View JSON' }}
        </Button>
      </template>
      <template #response="{ row }">
        <Button
          type="link"
          size="small"
          @click="openJsonEditor(row, 'response')"
        >
          {{ 'View JSON' }}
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
        <template #fallback>
          <div class="py-8 text-center"></div>
        </template>
      </Suspense>
    </Drawer>
  </Page>
</template>
```

### Step 5: Update Module-Specific API (Optional)

For backward compatibility, update `apps/web-antd/src/api/bom-master-data/audits.ts`:

```typescript
import type { ApiTableResponse, AuditRecord, FilterCriteria } from './types';
import { getAuditsApi } from '#/api/common/audits';

export namespace BomAuditsApi {
  export interface QueryParams extends FilterCriteria {
    page?: number;
    limit?: number;
    user_id?: string;
    status?: string;
    created_at_from?: string;
    created_at_to?: string;
  }
}

/**
 * Get BOM master data audit log
 * @param params Query parameters
 * @returns Paginated list of audit records
 */
export async function getBomAuditsApi(params: BomAuditsApi.QueryParams) {
  return getAuditsApi('supplierBom', params);
}
```

## Migration Checklist

For each module to migrate:

- [ ] Update view component to use `useAuditLog` composable
- [ ] Remove duplicate code (formOptions, gridOptions, openJsonEditor, etc.)
- [ ] Verify search filters work correctly
- [ ] Verify table displays correctly
- [ ] Verify JSON editor drawer works for payload and response
- [ ] Verify dynamic table columns generate correctly for payload.list
- [ ] Test pagination
- [ ] Test filtering by user, status, and time range
- [ ] Verify i18n translations display correctly
- [ ] (Optional) Update module-specific API file to use shared function

## Testing

### Unit Tests

Test the shared utilities:

```typescript
// tests/composables/useAuditLog/utils.test.ts
import { describe, it, expect } from 'vitest';
import { generateTableColumnsFromPayloadList } from '#/composables/useAuditLog/utils';

describe('generateTableColumnsFromPayloadList', () => {
  it('should generate columns from payload.list', () => {
    const payload = {
      list: [
        { id: 1, name: 'Item 1', value: 100 },
        { id: 2, name: 'Item 2', value: 200 },
      ],
    };
    const columns = generateTableColumnsFromPayloadList(payload, 'testModule');
    expect(columns).toHaveLength(3);
    expect(columns.map((c) => c.dataIndex)).toEqual(['id', 'name', 'value']);
  });
});
```

### Component Tests

Test module views:

```typescript
// tests/views/bom-master-data/audits/index.test.ts
import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import BomMasterDataAudits from '#/views/bom-master-data/audits/index.vue';

describe('BomMasterDataAudits', () => {
  it('should render search form', () => {
    const wrapper = mount(BomMasterDataAudits);
    expect(wrapper.find('[data-testid="search-form"]').exists()).toBe(true);
  });
});
```

## Common Issues and Solutions

### Issue: i18n keys not found

**Solution**: Ensure i18n files have the correct keys:

- `{i18nPrefix}.filters.user`
- `{i18nPrefix}.filters.status`
- `{i18nPrefix}.filters.timeRange`
- `{i18nPrefix}.table.{fieldName}` for all table columns

### Issue: Dynamic columns not showing

**Solution**: Verify payload.list is an array and contains objects with fields.

### Issue: API endpoint not found

**Solution**: Ensure endpoint value matches a value in `ENDPOINT_OPTIONS` constant.

## Next Steps

1. Create shared composable and utilities
2. Migrate one module as proof of concept
3. Test thoroughly
4. Migrate remaining modules incrementally
5. Remove duplicate code after all modules migrated
6. Add comprehensive code comments
7. Update documentation
