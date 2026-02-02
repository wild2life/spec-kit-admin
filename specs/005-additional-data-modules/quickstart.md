# Quickstart: Additional MES Data Modules

**Date**: 2024-12-19  
**Feature**: Additional MES Data Modules

## Overview

This guide provides a quick start for implementing 8 additional MES data modules, each with two sub-menus: Review Log and Manual Review. All modules follow the same patterns as the Material Master Data module.

## Prerequisites

- Vue 3 + Composition API knowledge
- TypeScript familiarity
- Understanding of Vben template structure
- Access to API: `https://edi.imotion.ai/api/v1`
- Material Master Data module implementation (for reference)

## Module List

1. **BOM Master Data** (BOM主数据)
   - Route: `/sqe_supplier_bom`
   - API: `supplierBom`

2. **Incoming Inspection Data** (来料检验数据)
   - Route: `/pro_material_stock`
   - API: `supplierProMaterialStock`

3. **Process Route** (工艺路线)
   - Route: `/supplier_pro_process_sub`
   - API: `supplierProProcess`

4. **Station First Pass Rate** (工位一次合格率)
   - Route: `/supplier_pro_station_first_passyield`
   - API: `supplierProStationFirstPassyield`

5. **OEE Time Details** (OEE时间明细)
   - Route: `/supplier_pro_oee_time_details`
   - API: `supplierProOeeTimeDetails`

6. **Process Equipment** (工艺装备)
   - Route: `/supplier_pro_process_equipment`
   - API: `supplierProProcessEquipment`

7. **Product First Pass Rate** (产品一次合格率)
   - Route: `/supplier_pro_first_passyield`
   - API: `supplierProFirstPassyield`

8. **OEE Achievement Rate** (OEE达成率)
   - Route: `/supplier_pro_oee_achievement_rate`
   - API: `supplierProOeeAchievementRate`

## Implementation Steps

### Step 1: Create Route Configuration

For each module, create a route configuration file in `apps/web-antd/src/router/routes/modules/`.

**Example for BOM Master Data** (`bom-master-data.ts`):

```typescript
import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      icon: 'lucide:package',
      title: $t('page.bomMasterData.title'),
    },
    name: 'BomMasterData',
    path: 'sqe_supplier_bom',
    children: [
      {
        name: 'BomMasterDataAudits',
        path: 'audits',
        component: () => import('#/views/bom-master-data/audits/index.vue'),
        meta: {
          icon: 'lucide:file-text',
          title: $t('page.bomMasterData.audits'),
        },
      },
      {
        name: 'BomMasterDataReviews',
        path: 'reviews',
        component: () => import('#/views/bom-master-data/reviews/index.vue'),
        meta: {
          icon: 'lucide:edit',
          title: $t('page.bomMasterData.reviews'),
        },
      },
    ],
  },
];

export default routes;
```

**Repeat for all 8 modules**, replacing:

- Module name (e.g., `BomMasterData` → `IncomingInspectionData`)
- Route path (e.g., `sqe_supplier_bom` → `pro_material_stock`)
- i18n keys (e.g., `bomMasterData` → `incomingInspectionData`)

### Step 2: Create API Files

For each module, create API directory structure in `apps/web-antd/src/api/`.

**Example for BOM Master Data**:

**`apps/web-antd/src/api/bom-master-data/index.ts`**:

```typescript
export * from './audits';
export * from './reviews';
export * from './types';
```

**`apps/web-antd/src/api/bom-master-data/types.ts`**:

```typescript
import type { User } from '../core';

export interface BomMasterDataRecord {
  id: string;
  userId: string;
  user: User;
  endpoint: string;
  created_at: string;
  updated_at?: string;
  status: string;
  modified_payload: Record<string, unknown>;
  original_payload: Record<string, unknown>;
  review_comment: string;
  reason: string;
}

export interface FilterCriteria {
  userId?: null | string;
  status?: null | string;
  created_at_from?: null | string;
  created_at_to?: null | string;
  page?: number;
  limit?: number;
}

export interface ApiTableResponse<T = BomMasterDataRecord> {
  total: number;
  list: T[];
}

export interface AuditRecord {
  id: number;
  updated_at: string;
  created_at: string;
  user_id: number;
  user: User;
  status: string;
  endpoint: string;
  payload: Record<string, unknown>;
  response: Record<string, unknown>;
}
```

**`apps/web-antd/src/api/bom-master-data/audits.ts`**:

```typescript
import type { ApiTableResponse, AuditRecord, FilterCriteria } from './types';

import { requestClient } from '#/api/request';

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

export async function getBomAuditsApi(params: BomAuditsApi.QueryParams) {
  return requestClient.get<ApiTableResponse<AuditRecord>>(
    '/edi/supplierBom/audits',
    {
      params,
    },
  );
}
```

**`apps/web-antd/src/api/bom-master-data/reviews.ts`**:

```typescript
import type {
  ApiTableResponse,
  FilterCriteria,
  BomMasterDataRecord,
} from './types';

import { requestClient } from '#/api/request';

export namespace BomReviewsApi {
  export interface QueryParams extends FilterCriteria {
    page?: number;
    limit?: number;
    user_id?: string;
    status?: string;
    created_at_from?: string;
    created_at_to?: string;
  }
}

export namespace SubmitReviewApi {
  export interface RequestBody {
    payload: Record<string, unknown>;
  }
}

export async function getBomReviewsApi(params: BomReviewsApi.QueryParams) {
  return requestClient.get<ApiTableResponse<BomMasterDataRecord>>(
    '/edi/supplierBom/reviews',
    {
      params,
    },
  );
}

export async function submitReviewApi(
  reviewId: string,
  payload: Record<string, unknown>,
) {
  return requestClient.post<SubmitReviewApi.RequestBody>(
    `/edi/submit-reviews/${reviewId}`,
    { payload },
  );
}
```

**Repeat for all 8 modules**, replacing:

- Module name in types and namespaces
- API endpoint path (e.g., `/edi/supplierBom/audits` → `/edi/supplierProMaterialStock/audits`)

### Step 3: Create View Components

For each module, create view directory structure in `apps/web-antd/src/views/`.

**Copy Material Master Data views as templates**:

- `apps/web-antd/src/views/material-master-data/audits/index.vue` → `apps/web-antd/src/views/{module}/audits/index.vue`
- `apps/web-antd/src/views/material-master-data/reviews/index.vue` → `apps/web-antd/src/views/{module}/reviews/index.vue`

**Replace module-specific values**:

- Import statements (API functions, types)
- API function calls (e.g., `getReviewsApi` → `getBomReviewsApi`)
- Type references (e.g., `MaterialMasterDataRecord` → `BomMasterDataRecord`)
- i18n keys (e.g., `materialMasterData` → `bomMasterData`)

**Example for BOM Master Data Reviews** (`apps/web-antd/src/views/bom-master-data/reviews/index.vue`):

```typescript
<script lang="ts" setup>
import type { VbenFormProps } from '#/adapter/form';
import type { VxeTableGridOptions } from '#/adapter/vxe-table';
import type { BomMasterDataRecord } from '#/api/bom-master-data';

import { defineAsyncComponent, ref } from 'vue';

import { Page, useVbenDrawer } from '@vben/common-ui';

import { Button, message } from 'ant-design-vue';
import dayjs from 'dayjs';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { getUsersApi } from '#/api';
import { getBomReviewsApi, submitReviewApi } from '#/api/bom-master-data';
import { $t } from '#/locales';

// ... rest of the component follows Material Master Data pattern
// Replace all materialMasterData references with bomMasterData
</script>
```

### Step 4: Create Internationalization Files

For each module, create i18n JSON files in `apps/web-antd/src/locales/langs/`.

**Example for BOM Master Data** (`apps/web-antd/src/locales/langs/zh-CN/bomMasterData.json`):

```json
{
  "title": "BOM主数据",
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
    "userId": "用户ID",
    "username": "用户名",
    "status": "状态",
    "endpoint": "端点",
    "originalPayload": "原始数据",
    "modifiedPayload": "修改数据",
    "createdAt": "创建时间",
    "updatedAt": "更新时间",
    "actions": "操作"
  },
  "submitSuccess": "提交成功",
  "errors": {
    "invalidJson": "无效的 JSON 格式"
  }
}
```

**Create English version** (`apps/web-antd/src/locales/langs/en-US/bomMasterData.json`):

```json
{
  "title": "BOM Master Data",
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
    "userId": "User ID",
    "username": "Username",
    "status": "Status",
    "endpoint": "Endpoint",
    "originalPayload": "Original Payload",
    "modifiedPayload": "Modified Payload",
    "createdAt": "Created At",
    "updatedAt": "Updated At",
    "actions": "Actions"
  },
  "submitSuccess": "Submitted successfully",
  "errors": {
    "invalidJson": "Invalid JSON format"
  }
}
```

**Repeat for all 8 modules**, translating module names and keeping structure consistent.

### Step 5: Register Routes

Add all route modules to the main router configuration in `apps/web-antd/src/router/routes/index.ts`:

```typescript
import bomMasterDataRoutes from './modules/bom-master-data';
import incomingInspectionDataRoutes from './modules/incoming-inspection-data';
import processRouteRoutes from './modules/process-route';
// ... import all 8 modules

// Add to routes array
const routes = [
  // ... existing routes
  ...bomMasterDataRoutes,
  ...incomingInspectionDataRoutes,
  ...processRouteRoutes,
  // ... add all 8 modules
];
```

## Implementation Checklist

For each of the 8 modules:

- [ ] Create route configuration file
- [ ] Create API directory with types, audits, reviews, and index files
- [ ] Create views directory with audits and reviews components
- [ ] Create i18n files (zh-CN and en-US)
- [ ] Register route in main router
- [ ] Test Review Log page (filters, pagination, data display)
- [ ] Test Manual Review page (filters, edit functionality, submit)
- [ ] Verify "approved" status prevents editing
- [ ] Verify internationalization works
- [ ] Verify mobile responsive layout

## Key Patterns to Follow

1. **Reuse Material Master Data patterns**: All modules should follow the exact same structure and interaction patterns
2. **Module-specific values only**: Only change API endpoints, route paths, type names, and i18n keys
3. **Consistent naming**: Use consistent naming conventions (camelCase for files, PascalCase for types)
4. **Shared submit API**: All modules use the same `submitReviewApi` function with endpoint `/edi/submit-reviews/:review_id`

## Testing

Test each module independently:

1. Navigate to Review Log page, verify data loads
2. Test all filters (user, status, time range)
3. Navigate to Manual Review page, verify invalid records display
4. Test edit functionality (open drawer, modify JSON, submit)
5. Verify "approved" status records cannot be edited
6. Test internationalization (switch languages)
7. Test mobile responsive layout

## Common Issues

1. **API endpoint mismatch**: Ensure API identifier matches the module (e.g., `supplierBom` for BOM Master Data)
2. **Route path mismatch**: Ensure route path matches specification (e.g., `sqe_supplier_bom` for BOM Master Data)
3. **i18n key mismatch**: Ensure i18n keys match module name (e.g., `bomMasterData` for BOM Master Data)
4. **Type name mismatch**: Ensure TypeScript types match module (e.g., `BomMasterDataRecord` for BOM Master Data)

## Next Steps

After implementing all 8 modules:

1. Verify all routes are accessible
2. Test all API endpoints
3. Verify all filters work correctly
4. Test edit and submit functionality across all modules
5. Verify internationalization for all modules
6. Performance testing with large datasets
