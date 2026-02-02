# Quickstart: Material Master Data Module

**Date**: 2024-12-04  
**Feature**: Material Master Data Module

## Overview

This guide provides a quick start for implementing the Material Master Data module with two sub-menus: Review Log and Manual Review.

## Prerequisites

- Vue 3 + Composition API knowledge
- TypeScript familiarity
- Understanding of Vben template structure
- Access to API: `https://edi.imotion.ai/api/v1`

## Implementation Steps

### 1. Create Route Configuration

Create `apps/web-antd/src/router/routes/modules/material-master-data.ts`:

```typescript
import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      icon: 'lucide:package',
      title: $t('page.materialMasterData.title'),
    },
    name: 'MaterialMasterData',
    path: '/sqe_supplier_bom',
    children: [
      {
        name: 'MaterialMasterDataAudits',
        path: '/audits',
        component: () =>
          import('#/views/material-master-data/audits/index.vue'),
        meta: {
          icon: 'lucide:file-text',
          title: $t('page.materialMasterData.audits'),
        },
      },
      {
        name: 'MaterialMasterDataReviews',
        path: '/reviews',
        component: () =>
          import('#/views/material-master-data/reviews/index.vue'),
        meta: {
          icon: 'lucide:edit',
          title: $t('page.materialMasterData.reviews'),
        },
      },
    ],
  },
];

export default routes;
```

### 2. Create API Files

Create `apps/web-antd/src/api/material-master-data/index.ts`:

```typescript
export * from './audits';
export * from './reviews';
```

Create `apps/web-antd/src/api/material-master-data/audits.ts`:

```typescript
import { requestClient } from '#/api/request';

export namespace AuditsApi {
  export interface QueryParams {
    page?: number;
    limit?: number;
    user_id?: string;
    status?: string;
    created_at_from?: string;
    created_at_to?: string;
  }

  export interface MaterialMasterDataRecord {
    id: string;
    materialId: string;
    materialName?: string;
    materialProperties?: Record<string, unknown>;
    userId: string;
    userName?: string;
    submissionStatus: string;
    validationStatus: string;
    createdAt: string;
    updatedAt?: string;
    submittedAt?: string;
    correctionHistory?: unknown[];
  }

  export interface Response {
    code: number;
    data: {
      list: MaterialMasterDataRecord[];
      total: number;
      page: number;
      limit: number;
    };
    message?: string;
    error?: string;
  }
}

export async function getAuditsApi(params: AuditsApi.QueryParams) {
  return requestClient.get<AuditsApi.Response>(
    '/edi/supplierProMaterialData/audits',
    {
      params,
    },
  );
}
```

Create `apps/web-antd/src/api/material-master-data/reviews.ts` (similar structure with PUT endpoint for updates).

### 3. Create Internationalization Files

Create `apps/web-antd/src/locales/langs/zh-CN/materialMasterData.json`:

```json
{
  "title": "物料主数据",
  "audits": "审查日志",
  "reviews": "人工审查",
  "filters": {
    "user": "用户",
    "status": "提交状态",
    "timeRange": "时间范围"
  },
  "table": {
    "materialId": "物料ID",
    "materialName": "物料名称",
    "user": "用户",
    "status": "状态",
    "createdAt": "创建时间"
  }
}
```

Create corresponding English file in `en-US/`.

### 4. Create Review Log Page

Create `apps/web-antd/src/views/material-master-data/audits/index.vue`:

- Use `useVbenVxeGrid` composable
- Follow pattern from `playground/src/views/examples/vxe-table/form.vue`
- Configure filter form with user, status, and time range fields
- Display table with pagination
- Use TailwindCSS for styling

### 5. Create Manual Review Page

Create `apps/web-antd/src/views/material-master-data/reviews/index.vue`:

- Similar to Review Log but only shows invalid records
- Add edit functionality using VbenModal or VbenDrawer
- Use VbenForm for editing record fields
- Submit corrected data to API

## Key Implementation Notes

1. **Route Paths**: Use nested structure `/sqe_supplier_bom/audits` and `/sqe_supplier_bom/reviews`
2. **Table Component**: Always use `useVbenVxeGrid` composable
3. **Forms**: Use VbenForm for filters and editing
4. **Modals/Drawers**: Use VbenModal or VbenDrawer for editing
5. **Styling**: Use TailwindCSS classes
6. **Internationalization**: Use `$t()` function for all user-facing text
7. **API Base URL**: Configure in environment or use `https://edi.imotion.ai/api/v1`
8. **Performance**: Lazy load routes, use pagination, optimize bundle size

## Testing Checklist

- [ ] Routes load correctly and show in menu
- [ ] Review Log displays all records with filters
- [ ] Manual Review displays only invalid records
- [ ] Filters work correctly (user, status, time range)
- [ ] Pagination works
- [ ] Internationalization works (zh-CN, en-US)
- [ ] Mobile responsive layout
- [ ] Edit functionality in Manual Review
- [ ] Submit to Chery works
- [ ] Error handling works
- [ ] Loading states display correctly

## Performance Validation

- [ ] Initial page load < 1.5 seconds
- [ ] JS first bundle < 120KB
- [ ] Filter operations < 2 seconds
- [ ] Table handles 10,000+ records with pagination

## Reference Files

- Route example: `apps/web-antd/src/router/routes/modules/dashboard.ts`
- Table example: `playground/src/views/examples/vxe-table/form.vue`
- API example: `apps/web-antd/src/api/core/auth.ts`
- i18n example: `apps/web-antd/src/locales/langs/zh-CN/page.json`
