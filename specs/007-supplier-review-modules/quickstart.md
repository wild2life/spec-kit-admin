# Quickstart: Product First Pass Rate Manual Review Module

**Date**: 2025-01-27  
**Feature**: Product First Pass Rate Manual Review (User Story 3)

## Overview

This guide provides a quick start for implementing the Manual Review page for Product First Pass Rate module. The page allows users to review and correct invalid supplier data from MES before pushing it to downstream systems. The implementation reuses existing components and patterns from the audits page.

## Prerequisites

- Vue 3 + Composition API knowledge
- TypeScript familiarity
- Understanding of Vben template structure
- Access to API: `https://edi.imotion.ai/api/v1`
- Existing audits page implementation (for reference): `apps/web-antd/src/views/product-first-pass-rate/audits/index.vue`
- Understanding of `useAuditLog` composable
- Understanding of `JsonEditor` component

## Module Information

- **Module Name**: Product First Pass Rate (产品一次合格率)
- **Route Path**: `/supplier_pro_first_passyield/reviews`
- **API Endpoint**: `supplierProFirstPassyield`
- **API URL**: `GET /edi/supplierProFirstPassyield/reviews`
- **Submit API**: `POST /edi/submit-reviews/{id}` (shared across all modules)

## Implementation Steps

### Step 1: Add Reviews Route

Update the route configuration file `apps/web-antd/src/router/routes/modules/product-first-pass-rate.ts`:

```typescript
import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      title: $t('page.productFirstPassRate.title'),
      icon: 'lucide:check-circle',
    },
    name: 'ProductFirstPassRate',
    path: '/supplier_pro_first_passyield',
    children: [
      {
        name: 'ProductFirstPassRateAudits',
        path: 'audits',
        component: () =>
          import('#/views/product-first-pass-rate/audits/index.vue'),
        meta: {
          icon: 'lucide:file-text',
          title: $t('page.productFirstPassRate.audits'),
        },
      },
      {
        name: 'ProductFirstPassRateReviews',
        path: 'reviews',
        component: () =>
          import('#/views/product-first-pass-rate/reviews/index.vue'),
        meta: {
          icon: 'lucide:edit',
          title: $t('page.productFirstPassRate.reviews'),
        },
      },
    ],
  },
];

export default routes;
```

### Step 2: Add getReviewsApi to Common Reviews API

Update `apps/web-antd/src/api/common/reviews.ts` to add `getReviewsApi` function:

````typescript
/**
 * Common Reviews API
 * Shared API functions used across multiple data modules
 */

import type { ApiTableResponse, AuditRecord, FilterCriteria } from './types';

import { requestClient } from '#/api/request';

/**
 * Query parameters for reviews API requests
 * Extends FilterCriteria with additional review-specific parameters
 */
export interface ReviewQueryParams extends FilterCriteria {
  page?: number;
  limit?: number;
  user_id?: null | string;
  status?: null | string;
  created_at_from?: null | string;
  created_at_to?: null | string;
}

/**
 * Get review records for a specific endpoint
 *
 * @param endpoint - API endpoint identifier (e.g., 'supplierProFirstPassyield', 'supplierConMmrp')
 * @param params - Query parameters for filtering and pagination
 * @returns Paginated list of review records (invalid/pending records requiring manual review)
 *
 * @example
 * ```typescript
 * const response = await getReviewsApi('supplierProFirstPassyield', {
 *   page: 1,
 *   limit: 10,
 *   user_id: '123',
 *   status: 'pending',
 * });
 * ```
 */
export async function getReviewsApi(
  endpoint: string,
  params?: ReviewQueryParams,
) {
  return requestClient.get<ApiTableResponse<AuditRecord>>(
    `/edi/${endpoint}/reviews`,
    {
      params,
    },
  );
}

/**
 * Submit modified payload for review
 * This is a unified API used across all data modules
 * @param reviewId Review ID
 * @param payload Modified payload (JSON content)
 * @returns Response data
 */
export async function submitReviewApi(
  reviewId: string,
  payload: Record<string, unknown>,
) {
  return requestClient.post<Record<string, unknown>>(
    `/edi/submit-reviews/${reviewId}`,
    payload,
  );
}
````

**Note**: `getReviewsApi` follows the same pattern as `getAuditsApi` in `api/common/audits.ts`. No module-specific API files needed - use `getReviewsApi(endpoint, params)` directly in components.

### Step 3: Update i18n Files

Update `apps/web-antd/src/locales/langs/zh-CN/productFirstPassRate.json`:

```json
{
  "title": "产品一次合格率",
  "audits": "审查日志",
  "reviews": "人工审查",
  "filters": {
    "user": "用户",
    "status": "提交状态",
    "timeRange": "时间范围"
  },
  "table": {
    "id": "ID",
    "user": "用户",
    "status": "状态",
    "payload": "请求数据",
    "response": "响应数据",
    "createdAt": "创建时间",
    "updatedAt": "更新时间",
    "actions": "操作",
    "edit": "编辑"
  },
  "submitSuccess": "提交成功",
  "errors": {
    "invalidJson": "无效的 JSON 格式"
  }
}
```

Update `apps/web-antd/src/locales/langs/en-US/productFirstPassRate.json`:

```json
{
  "title": "Product First Pass Rate",
  "audits": "Review Log",
  "reviews": "Manual Review",
  "filters": {
    "user": "User",
    "status": "Submission Status",
    "timeRange": "Time Range"
  },
  "table": {
    "id": "ID",
    "user": "User",
    "status": "Status",
    "payload": "Payload",
    "response": "Response",
    "createdAt": "Created At",
    "updatedAt": "Updated At",
    "actions": "Actions",
    "edit": "Edit"
  },
  "submitSuccess": "Submitted successfully",
  "errors": {
    "invalidJson": "Invalid JSON format"
  }
}
```

### Step 4: Create Reviews View Component

Create `apps/web-antd/src/views/product-first-pass-rate/reviews/index.vue`:

```vue
<script lang="ts" setup>
import { computed, defineAsyncComponent } from 'vue';

import { Page } from '@vben/common-ui';

import { Button } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { useAuditLog } from '#/composables/useAuditLog';
import { getReviewsApi } from '#/api/common/reviews';

// Lazy load JsonEditor component
const JsonEditor = defineAsyncComponent(() =>
  import('#/components/json-editor').then((module) => module.JsonEditor),
);

// Use shared composable for review log functionality
// Note: useAuditLog can be configured for reviews by using reviews API
const {
  formOptions,
  gridOptions,
  openJsonEditor,
  editingJson,
  editingField,
  dynamicTableColumns,
  tableField,
  Drawer,
  setRefreshGrid,
} = useAuditLog({
  endpoint: 'supplierProFirstPassyield',
  i18nPrefix: 'productFirstPassRate',
  // Override API function to use reviews endpoint
  getAuditsApi: (params) => getReviewsApi('supplierProFirstPassyield', params),
});

const [Grid, gridApi] = useVbenVxeGrid({
  formOptions,
  gridOptions,
});

// Set refresh callback for grid
setRefreshGrid(() => {
  gridApi.query();
});

// Table columns configuration for JsonEditor table view
const tableColumns = computed(() => dynamicTableColumns.value);

// Handle edit button click
function handleEdit(record: any) {
  // Disable edit if status is "approved"
  if (record.status === 'approved') {
    return;
  }
  // Open JsonEditor with payload field (editable)
  openJsonEditor(record, 'payload');
}
</script>

<template>
  <Page auto-content-height class="product-first-pass-rate-reviews">
    <Grid>
      <template #actions="{ row }">
        <Button
          type="link"
          size="small"
          :disabled="row.status === 'approved'"
          @click="handleEdit(row)"
        >
          {{ $t('productFirstPassRate.table.edit') }}
        </Button>
      </template>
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

    <Drawer content-class="p-0" class="w-[80%]">
      <Suspense>
        <JsonEditor
          v-if="editingField && editingJson !== null"
          v-model="editingJson"
          :show-fullscreen="true"
          :readonly="editingField !== 'payload'"
          :table-field="editingField === 'payload' ? tableField : ''"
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

**Key Points**:

- Uses `useAuditLog` composable with reviews API override (using `getReviewsApi` from common API)
- Same table structure and search form as audits page
- Edit button in actions column (disabled for "approved" status)
- JsonEditor drawer with editable mode for payload
- Submit functionality handled by composable's `onConfirm` callback
- No module-specific API files needed - uses unified `getReviewsApi` from `api/common/reviews.ts`

### Step 5: Verify useAuditLog Composable Support

Check that `useAuditLog` composable supports custom API function override. If not, you may need to:

1. Modify `useAuditLog` to accept optional `getAuditsApi` parameter
2. Or create a wrapper that uses reviews API

**Reference**: Check `apps/web-antd/src/composables/useAuditLog/index.ts` for current implementation.

**Note**: The composable should accept a function parameter that matches the signature of `getAuditsApi`, allowing you to pass `getReviewsApi` with the endpoint pre-configured.

### Step 6: Test Implementation

1. **Navigate to reviews page**: `/supplier_pro_first_passyield/reviews`
2. **Verify table loads**: Should show records with status "pending" or "rejected"
3. **Test filters**: User, status, time range filters should work
4. **Test Edit button**:
   - Click Edit on non-approved record → Drawer opens with JsonEditor
   - Edit button should be disabled for "approved" records
5. **Test editing**:
   - Modify JSON content in editor
   - Switch between JSON and table views (if payload contains array)
   - Verify synchronization between views
6. **Test submit**:
   - Click Submit button in drawer
   - Verify success message
   - Verify drawer closes
   - Verify table refreshes
   - Verify record status updates

## Key Differences from Audits Page

1. **API Function**: Uses `getReviewsApi` from `api/common/reviews.ts` instead of `getAuditsApi`
2. **API Endpoint**: Uses `/reviews` instead of `/audits` (handled by `getReviewsApi`)
3. **Data Filtering**: Backend filters to show only invalid/pending records
4. **Operation Column**: Edit button instead of just View JSON
5. **JsonEditor Mode**: Editable (`readonly=false`) for payload field
6. **Submit Functionality**: Enabled via composable's `onConfirm` callback

## Common Issues and Solutions

### Issue: Edit button not working

**Solution**: Ensure `useAuditLog` composable's `onConfirm` callback is properly configured and `readonly` prop is set to `false` for payload field.

### Issue: Table not showing reviews data

**Solution**: Verify API endpoint is correct (`supplierProFirstPassyield/reviews`) and backend is filtering correctly.

### Issue: Submit not working

**Solution**: Check that `submitReviewApi` is imported and `onConfirm` callback is calling it with correct parameters (entire payload object, not wrapped).

### Issue: JsonEditor not editable

**Solution**: Ensure `readonly` prop is set to `false` when `editingField === 'payload'`.

## Next Steps

After implementing Product First Pass Rate reviews page:

1. Test all functionality thoroughly
2. Verify i18n translations
3. Check mobile responsiveness
4. Document any deviations from spec
5. Prepare for other 6 modules in User Story 3 (same pattern)

## References

- Existing audits page: `apps/web-antd/src/views/product-first-pass-rate/audits/index.vue`
- useAuditLog composable: `apps/web-antd/src/composables/useAuditLog/index.ts`
- JsonEditor component: `apps/web-antd/src/components/json-editor/index.vue`
- Common Reviews API: `apps/web-antd/src/api/common/reviews.ts` (contains `getReviewsApi` and `submitReviewApi`)
- Common Audits API: `apps/web-antd/src/api/common/audits.ts` (reference for `getAuditsApi` pattern)
- Spec: `specs/007-supplier-review-modules/spec.md`
- Data Model: `specs/007-supplier-review-modules/data-model.md`
