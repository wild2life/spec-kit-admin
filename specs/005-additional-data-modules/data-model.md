# Data Model: Additional MES Data Modules

**Date**: 2024-12-19  
**Feature**: Additional MES Data Modules

## Entities

### DataModuleRecord

Represents a single data entry from MES system for any of the 8 modules. The structure is consistent across all modules, with module-specific data contained within the payload fields.

**Attributes**:

- `id` (string, required): Unique identifier for the record
- `user_id` (string, required): ID of user who submitted/created the record
- `user` (User object, optional): User information (username, nickname, etc.)
- `endpoint` (string, required): API endpoint identifier
- `status` (string, required): Current submission status (pending, approved, rejected, submitted, corrected)
- `original_payload` (object, required): Original data from MES (module-specific structure)
- `modified_payload` (object, optional): User-modified data (module-specific structure)
- `response` (object, optional): Response data from downstream system
- `created_at` (string, required): ISO 8601 timestamp of record creation
- `updated_at` (string, optional): ISO 8601 timestamp of last update
- `review_comment` (string, optional): Review comment
- `reason` (string, optional): Reason for validation failure or status change

**Validation Rules**:

- `id` must be non-empty
- `user_id` must be non-empty
- `status` must be one of: pending, approved, rejected, submitted, corrected
- `created_at` must be valid ISO 8601 date string
- `original_payload` must be a valid JSON object
- Records with `status: "approved"` cannot be edited

**State Transitions**:

- Initial state: `status: "pending"`
- After manual correction and submission: `status: "approved"` or `status: "submitted"`
- Once `status: "approved"`, record cannot be edited

**Module-Specific Payload Structures**: Each module has its own payload structure within `original_payload` and `modified_payload`:

- BOM Master Data: BOM structure data
- Incoming Inspection Data: Material stock/inspection data
- Process Route: Process route configuration data
- Station First Pass Rate: Station quality metrics data
- OEE Time Details: OEE time tracking data
- Process Equipment: Equipment configuration data
- Product First Pass Rate: Product quality metrics data
- OEE Achievement Rate: OEE performance metrics data

### FilterCriteria

Represents the combination of filter selections used to filter displayed records across all 8 modules.

**Attributes**:

- `user_id` (string | null, optional): Selected user ID filter
- `status` (string | null, optional): Selected submission status filter
- `created_at_from` (string | null, optional): Start date/time for time range filter (ISO 8601 format: YYYY-MM-DD HH:mm:ss)
- `created_at_to` (string | null, optional): End date/time for time range filter (ISO 8601 format: YYYY-MM-DD HH:mm:ss)
- `page` (number, required): Current page number (default: 1)
- `limit` (number, required): Records per page (default: 10, max: 100)

**Validation Rules**:

- `page` must be >= 1
- `limit` must be >= 1 and <= 100
- `created_at_from` must be before or equal to `created_at_to` if both are provided
- Date strings must be valid format: YYYY-MM-DD HH:mm:ss

### ApiTableResponse

Represents the standard API response structure for all modules.

**Attributes**:

- `total` (number, required): Total number of records matching filter
- `list` (array, required): Array of DataModuleRecord

**Validation Rules**:

- `total` must be >= 0
- `list.length` must be <= `limit` from request

### User

Represents a system user (for filter dropdown and record association).

**Attributes**:

- `id` (string, required): User ID
- `username` (string, optional): Username
- `nickname` (string, optional): User nickname/display name

**Note**: User list is fetched from `getUsersApi` endpoint for use in ApiSelect component.

### SubmitReviewRequest

Represents the request body for submitting modified payload data.

**Attributes**:

- `payload` (object, required): Modified payload data (JSON object)

**Validation Rules**:

- `payload` must be a valid JSON object
- JSON must be parseable before submission

## Relationships

- **DataModuleRecord** belongs to **User** (via `user_id`)
- **FilterCriteria** filters **DataModuleRecord** collection
- **ApiTableResponse** contains array of **DataModuleRecord**
- **SubmitReviewRequest** updates **DataModuleRecord** via submit API

## Data Flow

### Review Log Page (All 8 Modules)

1. User applies filters → FilterCriteria
2. API call: `GET /edi/{module}/audits` with FilterCriteria → ApiTableResponse
3. ApiTableResponse.list → Display DataModuleRecord[] in table
4. User can view original_payload and response in JSON viewer (readonly)

### Manual Review Page (All 8 Modules)

1. User applies filters → FilterCriteria (shows invalid records)
2. API call: `GET /edi/{module}/reviews` with FilterCriteria → ApiTableResponse
3. ApiTableResponse.list → Display DataModuleRecord[] in table
4. User clicks Edit button (disabled if status === "approved")
5. Drawer opens with JsonEditor showing original_payload
6. User modifies JSON content
7. User clicks Submit → SubmitReviewRequest (with modified payload)
8. API call: `POST /edi/submit-reviews/:review_id` with SubmitReviewRequest
9. On success: Update status, close drawer, refresh table

## API Data Mapping

### Request Parameters (mapped from FilterCriteria)

All modules use the same request parameters:

- `page` → `page` (query parameter)
- `limit` → `limit` (query parameter)
- `user_id` → `user_id` (query parameter, if provided)
- `status` → `status` (query parameter, if provided)
- `created_at_from` → `created_at_from` (query parameter, format: YYYY-MM-DD HH:mm:ss, if provided)
- `created_at_to` → `created_at_to` (query parameter, format: YYYY-MM-DD HH:mm:ss, if provided)

### Response Mapping

All modules use the same response structure:

- API response `data.list[]` → DataModuleRecord[]
- API response `data.total` → total count

### Submit Request Mapping

All modules use the same submit endpoint:

- `POST /edi/submit-reviews/:review_id`
- Request body: `{ payload: <modified JSON object> }`
- Response: Success/error response

## Module-Specific API Endpoints

### Audits Endpoints (Review Log)

1. BOM Master Data: `GET /edi/supplierBom/audits`
2. Incoming Inspection Data: `GET /edi/supplierProMaterialStock/audits`
3. Process Route: `GET /edi/supplierProProcess/audits`
4. Station First Pass Rate: `GET /edi/supplierProStationFirstPassyield/audits`
5. OEE Time Details: `GET /edi/supplierProOeeTimeDetails/audits`
6. Process Equipment: `GET /edi/supplierProProcessEquipment/audits`
7. Product First Pass Rate: `GET /edi/supplierProFirstPassyield/audits`
8. OEE Achievement Rate: `GET /edi/supplierProOeeAchievementRate/audits`

### Reviews Endpoints (Manual Review)

1. BOM Master Data: `GET /edi/supplierBom/reviews`
2. Incoming Inspection Data: `GET /edi/supplierProMaterialStock/reviews`
3. Process Route: `GET /edi/supplierProProcess/reviews`
4. Station First Pass Rate: `GET /edi/supplierProStationFirstPassyield/reviews`
5. OEE Time Details: `GET /edi/supplierProOeeTimeDetails/reviews`
6. Process Equipment: `GET /edi/supplierProProcessEquipment/reviews`
7. Product First Pass Rate: `GET /edi/supplierProFirstPassyield/reviews`
8. OEE Achievement Rate: `GET /edi/supplierProOeeAchievementRate/reviews`

### Submit Endpoint (Shared)

- All modules: `POST /edi/submit-reviews/:review_id`
