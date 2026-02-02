# Quickstart: Rule-Based Review System for Data Modules

**Date**: 2025-01-27  
**Feature**: Rule-Based Review System for Data Modules

## Overview

This guide provides a quick start for implementing the rule-based review system, including 7 new data modules with unified review log interfaces, menu restructuring, and rule management functionality.

## Prerequisites

- Vue 3 + Composition API knowledge
- TypeScript familiarity
- Understanding of Vben template structure
- Access to API: `https://edi.imotion.ai/api/v1`
- Material Master Data module implementation (for reference)
- Existing 8 data modules from spec 005 (for reference)

## Module List

### New Modules

1. **Personnel Qualification Information** (人员资质信息)
   - Route: `/supplier_employee/audits`
   - API Endpoint: `supplierEmployee`
   - API: `GET /edi/supplierEmployee/audits`

2. **Attachment Data** (附件类数据)
   - Route: `/supplier_pro_attachment_data/audits`
   - API Endpoint: `supplierProAttachmentData`
   - API: `GET /edi/supplierProAttachmentData/audits`

3. **Supplier Basic Information** (供应商基础信息)
   - Route: `/supplier_info/audits`
   - API Endpoint: `supplierInfo`
   - API: `GET /edi/supplierInfo/audits`

4. **Process Control Quality Data** (过程控制项质量数据)
   - Route: `/supplier_pro_cps/audits`
   - API Endpoint: `supplierProCps`
   - API: `GET /edi/supplierProCps/audits`

5. **Production Scheduling Data** (排产数据)
   - Route: `/supplier_pro_schedue/audits`
   - API Endpoint: `supplierProScheduling`
   - API: `GET /edi/supplierProScheduling/audits`

6. **Defect Business Data** (缺陷业务数据)
   - Route: `/supplier_pro_flaw/audits`
   - API Endpoint: `supplierProFlaw`
   - API: `GET /edi/supplierProFlaw/audits`

7. **Purchase Order Risk Confirmation** (采购订单风险确认)
   - Route: `/supplier_con_po/audits`
   - API Endpoint: `supplierConPo`
   - API: `GET /edi/supplierConPo/audits`

### Existing Modules (Updated)

All existing modules keep their current routes but remove `/reviews` child routes:

- Material Master Data: `/supplier_pro_material_data/audits` (remove `/reviews`)
- BOM Master Data: `/sqe_supplier_bom/audits` (remove `/reviews`)
- Incoming Inspection Data: `/pro_material_stock/audits` (remove `/reviews`)
- Process Route: `/supplier_pro_process_sub/audits` (remove `/reviews`)
- Station First Pass Rate: `/supplier_pro_station_first_passyield/audits` (remove `/reviews`)
- OEE Time Details: `/supplier_pro_oee_time_details/audits` (remove `/reviews`)
- Process Equipment: `/supplier_pro_process_equipment/audits` (remove `/reviews`)
- Product First Pass Rate: `/supplier_pro_first_passyield/audits` (remove `/reviews`)
- OEE Achievement Rate: `/supplier_pro_oee_achievement_rate/audits` (remove `/reviews`)
- Supplier Finished Product Inventory Data: `/supplier_sinv_data_main/audits` (remove `/reviews`)

## Implementation Steps

### Step 1: Create Route Configuration for New Modules

For each new module, create a route configuration file in `apps/web-antd/src/router/routes/modules/`.

**Example for Personnel Qualification Information** (`personnel-qualification.ts`):

```typescript
import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      title: $t('page.personnelQualification.title'),
      icon: 'lucide:user-check',
    },
    name: 'PersonnelQualification',
    path: 'supplier_employee',
    children: [
      {
        name: 'PersonnelQualificationAudits',
        path: 'audits',
        component: () =>
          import('#/views/personnel-qualification/audits/index.vue'),
        meta: {
          icon: 'lucide:file-text',
          title: $t('page.personnelQualification.audits'),
        },
      },
    ],
  },
];

export default routes;
```

**Note**: Only `/audits` route, no `/reviews` route.

### Step 2: Update Existing Module Routes

Remove `/reviews` child routes from all existing module route files.

**Example for Material Master Data** (update `material-master-data.ts`):

```typescript
// Remove the reviews route, keep only audits
const routes: RouteRecordRaw[] = [
  {
    meta: {
      title: $t('page.materialMasterData.title'),
      icon: 'lucide:box',
    },
    name: 'MaterialMasterData',
    path: 'supplier_pro_material_data',
    children: [
      {
        name: 'MaterialMasterDataAudits',
        path: 'audits',
        component: () =>
          import('#/views/material-master-data/audits/index.vue'),
        meta: {
          icon: 'lucide:file-text',
          title: $t('page.materialMasterData.audits'),
        },
      },
      // Remove reviews route
    ],
  },
];
```

### Step 3: Create API Functions for New Modules

For each new module, create API functions in `apps/web-antd/src/api/{module}/audits.ts`.

**Example for Personnel Qualification Information** (`apps/web-antd/src/api/personnel-qualification/audits.ts`):

```typescript
import type { ApiTableResponse, AuditRecord, FilterCriteria } from './types';

import { requestClient } from '#/api/request';

export namespace PersonnelQualificationAuditsApi {
  export interface QueryParams extends FilterCriteria {
    page?: number;
    limit?: number;
    user_id?: number;
    status?: string;
    created_at_from?: string;
    created_at_to?: string;
  }
}

/**
 * Get personnel qualification information audit log
 * @param params Query parameters
 * @returns Paginated list of audit records
 */
export async function getPersonnelQualificationAuditsApi(
  params: PersonnelQualificationAuditsApi.QueryParams,
) {
  return requestClient.get<ApiTableResponse<AuditRecord>>(
    '/edi/supplierEmployee/audits',
    {
      params,
    },
  );
}
```

### Step 4: Create Review Log Page Components

For each new module, create a review log page component following the pattern from `apps/web-antd/src/views/supplier-sinv-data/audits/index.vue`.

**Key features**:

- Use `useVbenVxeGrid` composable
- Search form with ApiSelect (user), Select (status), RangePicker (time range)
- Table columns: ID, username, status, endpoint, request data, response data, create time, update time
- Click handlers for request/response data columns open VbenDrawer with JsonEditor
- Request data drawer: JSON view (payload) + table view (payload.list)
- Response data drawer: JSON view (response) only

### Step 5: Create Rule Management Module

Create rule management functionality:

**Route** (`apps/web-antd/src/router/routes/modules/modification-rules.ts`):

```typescript
import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      title: $t('page.modificationRules.title'),
      icon: 'lucide:settings-2',
      authority: ['sys_administrator'], // Role-based access
    },
    name: 'ModificationRules',
    path: 'modification-rules',
    component: () => import('#/views/modification-rules/index.vue'),
  },
];

export default routes;
```

**API** (`apps/web-antd/src/api/modification-rules/index.ts`):

```typescript
import { requestClient } from '#/api/request';

// List rules
export async function getModificationRulesApi(params: {
  page?: number;
  limit?: number;
  endpoint?: string;
  enabled?: boolean;
}) {
  return requestClient.get('/modification-rules', { params });
}

// Create rule
export async function createModificationRuleApi(data: {
  endpoint: string;
  rules: {
    modifications: Array<{ field: string; value: any; condition: string }>;
  };
  enabled: boolean;
}) {
  return requestClient.post('/modification-rules', data);
}

// Update rule
export async function updateModificationRuleApi(
  endpoint: string,
  data: {
    rules: {
      modifications: Array<{ field: string; value: any; condition: string }>;
    };
    enabled: boolean;
  },
) {
  return requestClient.put(`/modification-rules/${endpoint}`, data);
}

// Delete rule
export async function deleteModificationRuleApi(endpoint: string) {
  return requestClient.delete(`/modification-rules/${endpoint}`);
}
```

**Page Component** (`apps/web-antd/src/views/modification-rules/index.vue`):

- Use `useVbenVxeGrid` for rule list table
- Search form: endpoint (Select with options from API), enabled (Switch)
- Table columns: ID, endpoint, enabled, created_at, updated_at, actions
- Create button: Opens drawer with form (endpoint Input, rules JSON Editor, enabled Switch)
- Edit button: Opens drawer with form (endpoint disabled/read-only, rules JSON Editor, enabled Switch)
- Delete button: Confirmation dialog, then API call

### Step 6: Create Internationalization Files

For each new module, create i18n files in `apps/web-antd/src/locales/langs/{lang}/`.

**Example** (`apps/web-antd/src/locales/langs/zh-CN/personnelQualification.json`):

```json
{
  "page": {
    "personnelQualification": {
      "title": "人员资质信息",
      "audits": "审查日志"
    }
  },
  "personnelQualification": {
    "filters": {
      "user": "用户",
      "status": "提交状态",
      "timeRange": "时间范围"
    },
    "table": {
      "id": "ID",
      "username": "用户名",
      "status": "状态",
      "endpoint": "端点",
      "payload": "请求数据",
      "response": "响应数据",
      "createdAt": "创建时间",
      "updatedAt": "更新时间"
    }
  }
}
```

**Note**: Table column header translations for new modules will be provided later. Use placeholder keys for now.

### Step 7: Remove Manual Review Pages

Delete the following from existing modules:

- `/views/{module}/reviews/index.vue` files
- `/api/{module}/reviews.ts` files
- `/reviews` routes from route configuration files
- Related i18n keys (if unused)

### Step 8: Clean Up Unused Internationalization Fields

Audit existing i18n files and remove unused keys:

- Keys related to Manual Review pages
- Keys for removed features
- Unused table column headers
- Unused filter labels

## Key Patterns

### Search Form Pattern

```typescript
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
      label: $t('{module}.filters.user'),
    },
    {
      component: 'Select',
      componentProps: {
        allowClear: true,
        options: [
          { label: '成功', value: 'success' },
          { label: '失败', value: 'failure' },
        ],
      },
      fieldName: 'status',
      label: $t('{module}.filters.status'),
    },
    {
      component: 'RangePicker',
      componentProps: {
        showTime: true,
        format: 'YYYY-MM-DD HH:mm:ss',
      },
      fieldName: 'timeRange',
      label: $t('{module}.filters.timeRange'),
    },
  ],
  showCollapseButton: true,
  submitOnChange: true,
  submitOnEnter: false,
};
```

### Table Column Pattern

```typescript
const gridOptions: VxeTableGridOptions<AuditRecord> = {
  columns: [
    { title: $t('{module}.table.id'), field: 'id', width: 80 },
    {
      title: $t('{module}.table.username'),
      field: 'user',
      formatter: ({ cellValue }) => cellValue?.username || '-',
    },
    { title: $t('{module}.table.status'), field: 'status' },
    { title: $t('{module}.table.endpoint'), field: 'endpoint' },
    {
      title: $t('{module}.table.payload'),
      field: 'payload',
      slots: { default: 'payload' },
    },
    {
      title: $t('{module}.table.response'),
      field: 'response',
      slots: { default: 'response' },
    },
    {
      title: $t('{module}.table.createdAt'),
      field: 'created_at',
      formatter: 'formatDateTime',
    },
    {
      title: $t('{module}.table.updatedAt'),
      field: 'updated_at',
      formatter: 'formatDateTime',
    },
  ],
  // ... rest of config
};
```

### Drawer Pattern

```typescript
function openJsonEditor(record: AuditRecord, field: 'payload' | 'response') {
  editingRecord.value = record;
  editingField.value = field;
  editingJson.value = JSON.stringify(record[field], null, 2);
  drawerApi.open();
}
```

## Testing Checklist

- [ ] All 7 new modules have route configurations
- [ ] All new modules have API functions
- [ ] All new modules have review log page components
- [ ] All existing modules have `/reviews` routes removed
- [ ] All existing modules have Manual Review pages deleted
- [ ] Rule management route is configured with role-based access
- [ ] Rule management API functions are implemented
- [ ] Rule management page component is implemented
- [ ] All i18n files are created for new modules
- [ ] Unused i18n keys are removed
- [ ] Search forms work correctly (user, status, time range)
- [ ] Tables display data correctly
- [ ] Drawers open with correct data (JSON + table views)
- [ ] Role-based access control works for rule management
- [ ] Rule CRUD operations work correctly
- [ ] Endpoint field is immutable in rule update form

## Next Steps

After completing the quickstart:

1. Implement unit tests for API functions
2. Implement component tests for page components
3. Test role-based access control
4. Verify internationalization across all languages
5. Performance testing with large datasets
6. User acceptance testing
