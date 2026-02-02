# Data Model: Product First Pass Rate Manual Review Module

**Date**: 2025-01-27  
**Feature**: Product First Pass Rate Manual Review (User Story 3)

## Entities

### ReviewRecord

Represents a single data entry from MES system for Product First Pass Rate module requiring manual review. The structure is consistent with other review modules.

**Attributes**:

- `id` (string | number, required): Unique identifier for the record
- `user_id` (string | number, required): ID of user who submitted/created the record
- `user` (User object, required): User information (username, nickname, etc.)
- `endpoint` (string, required): API endpoint identifier (`supplierProFirstPassyield`)
- `status` (string, required): Current submission status (pending, approved, rejected, submitted, corrected)
- `original_payload` (object, required): Original data from MES (Product First Pass Rate specific structure)
- `modified_payload` (object, optional): User-modified data (Product First Pass Rate specific structure)
- `response` (object, optional): Response data from downstream system
- `created_at` (string, required): ISO 8601 timestamp of record creation (format: YYYY-MM-DD HH:mm:ss)
- `updated_at` (string, optional): ISO 8601 timestamp of last update (format: YYYY-MM-DD HH:mm:ss)
- `review_comment` (string, optional): Review comment
- `reason` (string, optional): Reason for validation failure or status change

**Validation Rules**:

- `id` must be non-empty
- `user_id` must be non-empty
- `status` must be one of: pending, approved, rejected, submitted, corrected
- `created_at` must be valid date string (YYYY-MM-DD HH:mm:ss format)
- `original_payload` must be a valid JSON object
- Records with `status: "approved"` cannot be edited (Edit button disabled)

**State Transitions**:

- Initial state: `status: "pending"` or `status: "rejected"` (shown in reviews page)
- After manual correction and submission: `status: "approved"` or `status: "submitted"`
- Once `status: "approved"`, record cannot be edited

**Product First Pass Rate Payload Structure**:

The `original_payload` and `modified_payload` contain Product First Pass Rate specific data:

```typescript
{
  plantId?: string;           // 工厂代码
  plantName?: string;          // 工厂名称
  workShift?: string;          // 班次
  testResult?: string;         // 测试结果
  workshopId?: string;         // 车间代码
  supplierCode?: string;       // 供应商代码
  supplierName?: string;       // 供应商名称
  workshopName?: string;       // 车间名称
  manufactureNo?: string;      // 生产工单号
  cheryProductNo?: string;     // 奇瑞零件号
  productBatchNo?: string;     // 生产批次号
  defectiveNumber?: number;    // 不合格数
  statisticalTime?: string;    // 生产日期
  vendorProductNo?: string;     // 供应商总成零件号
  workOrderNumber?: number;    // 批次计划数量
  acceptableNumber?: number;   // 合格数
  cheryProductName?: string;   // 奇瑞零件名称
  productionLineId?: string;    // 产线代码
  vendorProductName?: string;   // 供应商总成零件名称
  productionLineName?: string;  // 产线名称
  oncePassRateTagValue?: number; // 一次合格率标签值
  oncePassRateRealValue?: number; // 一次合格率
  // Additional fields as needed
}
```

**Note**: The payload structure may contain array fields (e.g., `list`) that can be displayed in table view within JsonEditor.

### FilterCriteria

Represents the combination of filter selections used to filter displayed records in Manual Review page.

**Attributes**:

- `user_id` (string | null, optional): Selected user ID filter
- `status` (string | null, optional): Selected submission status filter
- `created_at_from` (string | null, optional): Start date/time for time range filter (format: YYYY-MM-DD HH:mm:ss)
- `created_at_to` (string | null, optional): End date/time for time range filter (format: YYYY-MM-DD HH:mm:ss)
- `page` (number, required): Current page number (default: 1)
- `limit` (number, required): Records per page (default: 10, max: 100)

**Validation Rules**:

- `page` must be >= 1
- `limit` must be >= 1 and <= 100
- `created_at_from` must be before or equal to `created_at_to` if both are provided
- Date strings must be valid format: YYYY-MM-DD HH:mm:ss

**Note**: Reviews API automatically filters to show only invalid/pending records (status: "pending" or "rejected"), but additional status filter can further narrow results.

### ApiTableResponse

Represents the standard API response structure for reviews endpoint.

**Attributes**:

- `total` (number, required): Total number of records matching filter
- `list` (array, required): Array of ReviewRecord

**Validation Rules**:

- `total` must be >= 0
- `list.length` must be <= `limit` from request

### User

Represents a system user (for filter dropdown and record association).

**Attributes**:

- `id` (string | number, required): User ID
- `username` (string, optional): Username
- `nickname` (string, optional): User nickname/display name

**Note**: User list is fetched from `getUsersApi` endpoint for use in ApiSelect component.

### SubmitReviewRequest

Represents the request body for submitting modified payload data.

**Attributes**:

- Entire payload object (not wrapped in container): The modified payload object itself is sent as request body

**Validation Rules**:

- Payload must be a valid JSON object
- JSON must be parseable before submission
- Payload must not be null, undefined, or an array (must be object)

**API Endpoint**: `POST /edi/submit-reviews/{review_id}`

- `{review_id}`: The ReviewRecord.id value
- Request body: The entire modified payload object (not wrapped in `{ payload: ... }`)

## Relationships

- **ReviewRecord** belongs to **User** (via `user_id`)
- **FilterCriteria** filters **ReviewRecord** collection
- **ApiTableResponse** contains array of **ReviewRecord**
- **SubmitReviewRequest** updates **ReviewRecord** via submit API

## Data Flow

### Manual Review Page Flow

1. **Page Load**:
   - User navigates to `/supplier_pro_first_passyield/reviews`
   - Page loads with default filters (no filters applied initially)
   - API call: `GET /edi/supplierProFirstPassyield/reviews` with default pagination
   - Backend filters to show only invalid/pending records (status: "pending" or "rejected")
   - Response: `ApiTableResponse` with `list` of `ReviewRecord[]`
   - Display records in table using `useVbenVxeGrid`

2. **Filter Application**:
   - User selects filters (user, status, time range) → `FilterCriteria`
   - API call: `GET /edi/supplierProFirstPassyield/reviews` with `FilterCriteria` as query parameters
   - Response: Filtered `ApiTableResponse`
   - Table updates to show filtered results

3. **Edit Record**:
   - User clicks Edit button in operation column (disabled if `status === "approved"`)
   - Drawer opens with JsonEditor component
   - JsonEditor displays `original_payload` in JSON editor view
   - If payload contains array field (e.g., `list`), table view is also available
   - User can switch between JSON editor and table views
   - User modifies payload content

4. **Submit Modified Data**:
   - User clicks Submit button in drawer
   - Parse JSON string to object → validate it's an object (not array/null)
   - API call: `POST /edi/submit-reviews/{id}` with entire modified payload object as request body
   - On success:
     - Show success message
     - Close drawer
     - Refresh table (re-fetch data)
     - Record status updates to "approved" or "submitted"

5. **View JSON (Read-only)**:
   - User can click "View JSON" for response field (readonly)
   - Same Drawer/JsonEditor interaction but readonly mode

## API Data Mapping

### Reviews Request Parameters

Mapped from FilterCriteria to query parameters:

- `page` → `page` (query parameter, integer, default: 1)
- `limit` → `limit` (query parameter, integer, default: 10, max: 100)
- `user_id` → `user_id` (query parameter, string, optional)
- `status` → `status` (query parameter, string, optional, enum: pending, approved, rejected, submitted, corrected)
- `created_at_from` → `created_at_from` (query parameter, string, format: YYYY-MM-DD HH:mm:ss, optional)
- `created_at_to` → `created_at_to` (query parameter, string, format: YYYY-MM-DD HH:mm:ss, optional)

**Note**: Backend automatically filters to show only invalid/pending records, but status filter can further narrow results.

### Reviews Response Mapping

Standard response structure:

- API response `data.list[]` → `ReviewRecord[]`
- API response `data.total` → total count (number)

### Submit Request Mapping

Submit endpoint:

- `POST /edi/submit-reviews/{review_id}`
- `{review_id}`: URL path parameter (ReviewRecord.id converted to string)
- Request body: The entire modified payload object (not wrapped in container object)
  - Example: `{ plantId: "...", supplierCode: "...", ... }` (not `{ payload: { ... } }`)
- Response: Success/error response

## Module-Specific API Endpoints

### Reviews Endpoint (Manual Review)

- **Product First Pass Rate**: `GET /edi/supplierProFirstPassyield/reviews`
  - Returns: `ApiTableResponse` with `ReviewRecord[]`
  - Filters: Only shows records with `status: "pending"` or `status: "rejected"` by default
  - Additional filters: user_id, status, created_at_from, created_at_to

### Submit Endpoint (Shared)

- **All modules**: `POST /edi/submit-reviews/{review_id}`
  - Request body: Entire modified payload object (not wrapped)
  - Updates record status and modified_payload

## Data Validation

### Client-Side Validation

Before submitting:

1. JSON must be valid (parseable)
2. Parsed value must be an object (not array, null, or primitive)
3. Record status must not be "approved" (Edit button disabled)

### Server-Side Validation

Server validates:

1. Review record exists
2. Record status allows editing
3. Payload structure is valid
4. User has permission to edit

## Edge Cases

1. **Empty payload**: If `original_payload` is null/undefined, display empty JSON object `{}`
2. **Invalid JSON**: If payload is invalid JSON string, display as-is in editor, show error on submit
3. **Array payload**: If payload is an array, table view may not be available (depends on JsonEditor implementation)
4. **Large payloads**: JsonEditor handles large payloads, table view may have performance limits
5. **Concurrent edits**: No locking mechanism - last submit wins
6. **Status change during edit**: If record becomes "approved" between page load and submit, server rejects
