# Research: Rule-Based Review System for Data Modules

**Date**: 2025-01-27  
**Feature**: Rule-Based Review System for Data Modules

## Research Findings

### 1. Route Structure Pattern

**Decision**: Use first-level menu routes with `/audits` path for all modules. Remove nested structure and Manual Review routes.

**Rationale**:

- User requirement specifies first-level menu items that directly display review logs
- Eliminates two-level menu structure (Module/Review Log and Module/Manual Review)
- Simplifies navigation and provides immediate access to audit history
- Consistent with requirement to remove Manual Review pages

**Route Paths for New Modules**:

- Personnel Qualification Information: `/supplier_employee/audits`
- Attachment Data: `/supplier_pro_attachment_data/audits`
- Supplier Basic Information: `/supplier_info/audits`
- Process Control Quality Data: `/supplier_pro_cps/audits`
- Production Scheduling Data: `/supplier_pro_schedue/audits`
- Defect Business Data: `/supplier_pro_flaw/audits`
- Purchase Order Risk Confirmation: `/supplier_con_po/audits`

**Route Paths for Existing Modules**:

- All existing modules: Keep current route paths but remove `/reviews` child routes
- Only `/audits` routes remain for all modules

**Implementation**:

- One route configuration file per new module in `apps/web-antd/src/router/routes/modules/`
- Each file defines a first-level route with `/audits` child route
- Update existing module route files to remove `/reviews` routes
- Route configuration follows Material Master Data module pattern but simplified to single-level

**Alternatives considered**:

- Keep nested structure: Rejected - conflicts with user requirement for first-level menus
- Dynamic route generation: Rejected - overkill for static menu structure, less type-safe

### 2. API Endpoint Pattern

**Decision**: All review log APIs follow the pattern `/edi/{endpoint}/audits` where `{endpoint}` is the module's API identifier.

**Rationale**:

- User explicitly specified: "前端审查日志api地址均为/edi/{endpoint}/audits"
- Consistent pattern across all modules simplifies implementation
- Matches existing API structure from spec 005

**API Endpoints for New Modules**:

- Personnel Qualification Information: `/edi/supplierEmployee/audits`
- Attachment Data: `/edi/supplierProAttachmentData/audits`
- Supplier Basic Information: `/edi/supplierInfo/audits`
- Process Control Quality Data: `/edi/supplierProCps/audits`
- Production Scheduling Data: `/edi/supplierProScheduling/audits`
- Defect Business Data: `/edi/supplierProFlaw/audits`
- Purchase Order Risk Confirmation: `/edi/supplierConPo/audits`

**API Endpoints for Existing Modules**:

- Endpoints parsed from current API usage (e.g., `supplierProMaterialData`, `supplierBom`, etc.)
- All use `/edi/{endpoint}/audits` pattern

**Response Format**: All endpoints return standardized format:

```json
{
  "id": 835,
  "updated_at": "2025-12-11T10:12:27Z",
  "created_at": "2025-12-11T10:12:27Z",
  "user_id": 1,
  "user": {"nickname": "", "username": "", ...},
  "status": "success",
  "endpoint": "supplierBom",
  "payload": {"list": [], "total": 8, ...},
  "response": {}
}
```

**Implementation**:

- Create API functions in `apps/web-antd/src/api/{module}/audits.ts` for each module
- Use `requestClient.get` with standardized query parameters
- Type definitions shared across modules

### 3. Search Form Component Pattern

**Decision**: Use VbenForm with ApiSelect for users, Select for status, RangePicker for time range.

**Rationale**:

- User explicitly specified component types
- ApiSelect with `getUsersApi` provides user selection with API integration
- Select component with static options for status (success/failure)
- RangePicker provides date/time range selection with proper formatting

**Form Fields**:

- `user_id`: ApiSelect component, API: `getUsersApi`
- `status`: Select component, options: `[{label: '成功', value: 'success'}, {label: '失败', value: 'failure'}]`
- `timeRange`: RangePicker component, maps to `created_at_from` and `created_at_to`

**Implementation**:

- Use VbenForm with `fieldMappingTime: [['timeRange', ['created_at_from', 'created_at_to']]]`
- Follow pattern from `apps/web-antd/src/views/supplier-sinv-data/audits/index.vue`
- All modules use identical form structure

### 4. Table Structure and Drawer Interaction

**Decision**: Use useVbenVxeGrid with standardized columns. Click handlers open VbenDrawer with JsonEditor component.

**Rationale**:

- Required by constitution (Principle V)
- Consistent with existing Material Master Data and spec 005 modules
- JsonEditor component already exists and supports both JSON and table views

**Table Columns** (all modules):

- ID
- Username (from user object)
- Status
- Endpoint
- Request Data (clickable, opens drawer)
- Response Data (clickable, opens drawer)
- Create Time
- Update Time

**Drawer Implementation**:

- Request Data: Shows JsonEditor with `payload` field in JSON view, `payload.list` in table view
- Response Data: Shows JsonEditor with `response` field in JSON view only
- Use `useVbenDrawer` composable
- Lazy load JsonEditor component

**Table Column Headers**:

- Existing modules: Preserve current Chinese translations
- New modules: Translations to be provided later (documented in assumptions)

**Implementation**:

- Follow pattern from `apps/web-antd/src/views/supplier-sinv-data/audits/index.vue`
- Use `SUPPLIER_SINV_DATA_TABLE_FIELDS` pattern for table column definitions
- Create module-specific constants files for table field definitions

### 5. Rule Management API Pattern

**Decision**: Use RESTful API endpoints for rule management with role-based access control.

**Rationale**:

- User provided explicit API specifications
- RESTful pattern consistent with existing API structure
- Role-based access ensures only system_admin users can manage rules

**API Endpoints**:

- List: `GET /modification-rules` (query params: page, limit, endpoint, enabled)
- Create: `POST /modification-rules` (body: endpoint, rules, enabled)
- Update: `PUT /modification-rules/{endpoint}` (body: rules, enabled - endpoint not modifiable)
- Delete: `DELETE /modification-rules/{endpoint}`

**Request Parameters**:

- List: `page`, `limit`, `endpoint` (Select component, options from API), `enabled`
- Create: `endpoint` (Input), `rules` (JSON Editor), `enabled` (Switch)
- Update: `rules` (JSON Editor), `enabled` (Switch) - endpoint from URL path
- Delete: endpoint from URL path

**Response Format**:

```json
{
  "code": 200,
  "msg": "OK",
  "data": {
    "total": 1,
    "list": [
      {
        "id": 1,
        "updated_at": "2025-12-18T06:50:08Z",
        "created_at": "2025-12-18T06:50:08Z",
        "endpoint": "supplierProMaterialStock",
        "rules": {
          "modifications": [
            {
              "field": "checkResult",
              "value": "OK",
              "condition": "checkResult == 'NG'"
            }
          ]
        },
        "enabled": true
      }
    ]
  }
}
```

**Implementation**:

- Create API functions in `apps/web-antd/src/api/modification-rules/index.ts`
- Use `requestClient.get/post/put/delete` methods
- Type definitions for rule structure

### 6. Role-Based Access Control

**Decision**: Use route meta `authority` field and `hasAccessByRoles` composable for rule management access control.

**Rationale**:

- Existing pattern in system routes (see `apps/web-antd/src/router/routes/modules/system.ts`)
- Uses `authority: ['sys_administrator', 'super_administrator']` pattern
- Note: User specified `system_admin` but codebase uses `sys_administrator` - need to verify correct role name

**Implementation**:

- Add `authority: ['sys_administrator']` to rule management route meta
- Use `useAccess().hasAccessByRoles(['sys_administrator'])` in component for conditional rendering
- Route guard automatically handles access denial

**Alternatives considered**:

- Custom permission codes: Rejected - role-based access is simpler and matches existing patterns
- Backend-only access control: Rejected - frontend should also check for better UX

### 7. Internationalization Pattern

**Decision**: Use existing i18n infrastructure with module-specific JSON files. Remove unused keys.

**Rationale**:

- Existing i18n system already in place
- Module-specific files maintain organization
- User requirement to remove unused internationalization fields

**Implementation**:

- Create `{module}.json` files in `apps/web-antd/src/locales/langs/{lang}/` for each new module
- Use `$t()` function for all user-facing text
- Audit existing i18n files to identify and remove unused keys
- Follow existing key naming patterns (e.g., `page.{module}.title`, `{module}.filters.{field}`, `{module}.table.{column}`)

**Key Structure**:

```json
{
  "page": {
    "{module}": {
      "title": "...",
      "audits": "..."
    }
  },
  "{module}": {
    "filters": {
      "user": "...",
      "status": "...",
      "timeRange": "..."
    },
    "table": {
      "id": "...",
      "username": "...",
      "status": "...",
      "endpoint": "...",
      "payload": "...",
      "response": "...",
      "createdAt": "...",
      "updatedAt": "..."
    }
  }
}
```

### 8. Endpoint Discovery for Rule Management

**Decision**: Parse endpoint options from existing API usage and new module endpoints.

**Rationale**:

- User specified: "原有模版endpoint根据当前使用的api解析可以得到"
- Need to provide endpoint options for rule management filter and create form
- Options should include all existing module endpoints plus 7 new module endpoints

**Endpoint List** (to be parsed from codebase):

- Existing modules: Parse from current API files (e.g., `supplierProMaterialData`, `supplierBom`, `supplierProMaterialStock`, etc.)
- New modules: `supplierEmployee`, `supplierProAttachmentData`, `supplierInfo`, `supplierProCps`, `supplierProScheduling`, `supplierProFlaw`, `supplierConPo`

**Implementation**:

- Create constants file with all endpoint options
- Use in rule management filter (Select component) and create form (Input with autocomplete or Select)
- Options can be hardcoded or fetched from API if endpoint discovery API exists

**Alternatives considered**:

- Dynamic endpoint discovery API: Preferred if available, but can hardcode if not
- Parse from route definitions: Rejected - endpoints come from API identifiers, not routes
