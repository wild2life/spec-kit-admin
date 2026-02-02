# Data Model: Rule-Based Review System for Data Modules

**Date**: 2025-01-27  
**Feature**: Rule-Based Review System for Data Modules

## Entities

### ReviewLogRecord

Represents a single data submission record in the review log for any module.

**Attributes**:

- `id` (number, required): Unique record identifier
- `user_id` (number, required): ID of the user who submitted the data
- `user` (object, required): User object containing user information
  - `username` (string): Username
  - `nickname` (string): User's nickname
  - Additional user fields as provided by API
- `status` (string, required): Submission status (e.g., "success", "failure")
- `endpoint` (string, required): API endpoint identifier where data was submitted
- `payload` (object, required): Request data payload
  - `list` (array, optional): Array of data items for table view
  - `total` (number, optional): Total count
  - Additional payload fields as module-specific
- `response` (object, required): Response data from the system
- `created_at` (string, required): ISO 8601 timestamp when record was created
- `updated_at` (string, required): ISO 8601 timestamp when record was last updated

**Validation Rules**:

- `id` must be a positive integer
- `user_id` must be a positive integer
- `status` must be a valid status value
- `endpoint` must be a non-empty string
- `created_at` and `updated_at` must be valid ISO 8601 timestamps
- `payload` must be a valid JSON object
- `response` must be a valid JSON object

**Relationships**:

- Belongs to **User** (via `user_id`)
- Filtered by **FilterCriteria**

### ModificationRule

Represents a rule that automatically evaluates and modifies data submissions.

**Attributes**:

- `id` (number, required): Unique rule identifier
- `endpoint` (string, required): API endpoint identifier this rule applies to (immutable after creation)
- `rules` (object, required): Rule definition object
  - `modifications` (array, required): Array of modification rules
    - `field` (string, required): Field name to modify
    - `value` (any, required): New value to set
    - `condition` (string, required): Condition expression (e.g., "checkResult == 'NG'")
- `enabled` (boolean, required): Whether the rule is active
- `created_at` (string, required): ISO 8601 timestamp when rule was created
- `updated_at` (string, required): ISO 8601 timestamp when rule was last updated

**Validation Rules**:

- `id` must be a positive integer
- `endpoint` must be a non-empty string and cannot be modified after creation
- `rules.modifications` must be a non-empty array
- Each modification must have `field`, `value`, and `condition`
- `enabled` must be a boolean
- `created_at` and `updated_at` must be valid ISO 8601 timestamps

**Relationships**:

- Applies to **ReviewLogRecord** (via `endpoint` matching)
- Created/modified by **SystemAdministrator**

### FilterCriteria

Represents filter criteria for querying review log records.

**Attributes**:

- `user_id` (number, optional): Filter by user ID
- `status` (string, optional): Filter by submission status (e.g., "success", "failure")
- `created_at_from` (string, optional): Filter records created from this date/time (format: YYYY-MM-DD HH:mm:ss)
- `created_at_to` (string, optional): Filter records created up to this date/time (format: YYYY-MM-DD HH:mm:ss)
- `page` (number, optional): Page number for pagination (default: 1, minimum: 1)
- `limit` (number, optional): Records per page (default: 20, minimum: 1, maximum: 100)

**Validation Rules**:

- `user_id` must be a positive integer if provided
- `status` must be a valid status value if provided
- `created_at_from` and `created_at_to` must be valid date/time strings if provided
- `created_at_to` must be after `created_at_from` if both are provided
- `page` must be a positive integer
- `limit` must be between 1 and 100

**Relationships**:

- Filters **ReviewLogRecord** collection

### RuleFilterCriteria

Represents filter criteria for querying modification rules.

**Attributes**:

- `page` (number, optional): Page number for pagination (default: 1, minimum: 1)
- `limit` (number, optional): Records per page (default: 20, minimum: 1, maximum: 100)
- `endpoint` (string, optional): Filter by endpoint identifier
- `enabled` (boolean, optional): Filter by enabled status

**Validation Rules**:

- `page` must be a positive integer
- `limit` must be between 1 and 100
- `endpoint` must be a non-empty string if provided
- `enabled` must be a boolean if provided

**Relationships**:

- Filters **ModificationRule** collection

### ApiTableResponse<T>

Generic response structure for paginated API responses.

**Attributes**:

- `total` (number, required): Total number of records matching the query
- `list` (array<T>, required): Array of records for the current page

**Validation Rules**:

- `total` must be a non-negative integer
- `list` must be an array
- `list.length` should not exceed `limit` parameter

**Relationships**:

- Contains array of **ReviewLogRecord** or **ModificationRule**

### CreateRuleRequest

Request body for creating a new modification rule.

**Attributes**:

- `endpoint` (string, required): API endpoint identifier this rule applies to
- `rules` (object, required): Rule definition object
  - `modifications` (array, required): Array of modification rules
    - `field` (string, required): Field name to modify
    - `value` (any, required): New value to set
    - `condition` (string, required): Condition expression
- `enabled` (boolean, required): Whether the rule is active

**Validation Rules**:

- `endpoint` must be a non-empty string
- `rules.modifications` must be a non-empty array
- Each modification must have `field`, `value`, and `condition`
- `enabled` must be a boolean

### UpdateRuleRequest

Request body for updating an existing modification rule.

**Attributes**:

- `rules` (object, required): Rule definition object
  - `modifications` (array, required): Array of modification rules
    - `field` (string, required): Field name to modify
    - `value` (any, required): New value to set
    - `condition` (string, required): Condition expression
- `enabled` (boolean, required): Whether the rule is active

**Validation Rules**:

- `rules.modifications` must be a non-empty array
- Each modification must have `field`, `value`, and `condition`
- `enabled` must be a boolean
- Note: `endpoint` is NOT included - it cannot be modified and comes from URL path

## Relationships

- **ReviewLogRecord** belongs to **User** (via `user_id`)
- **ReviewLogRecord** is evaluated by **ModificationRule** (via `endpoint` matching)
- **FilterCriteria** filters **ReviewLogRecord** collection
- **RuleFilterCriteria** filters **ModificationRule** collection
- **ApiTableResponse** contains array of **ReviewLogRecord** or **ModificationRule**
- **CreateRuleRequest** creates **ModificationRule**
- **UpdateRuleRequest** updates **ModificationRule** (endpoint immutable)
- **ModificationRule** is created/modified by **SystemAdministrator** (role-based access)

## Data Flow

### Review Log Page (All Modules)

1. User applies filters → **FilterCriteria**
2. API call: `GET /edi/{endpoint}/audits` with **FilterCriteria** → **ApiTableResponse<ReviewLogRecord>**
3. **ApiTableResponse.list** → Display **ReviewLogRecord[]** in table
4. User clicks request data column → Open drawer with JsonEditor showing `payload` (JSON view) and `payload.list` (table view)
5. User clicks response data column → Open drawer with JsonEditor showing `response` (JSON view)

### Rule Management Page

1. System admin applies filters → **RuleFilterCriteria**
2. API call: `GET /modification-rules` with **RuleFilterCriteria** → **ApiTableResponse<ModificationRule>**
3. **ApiTableResponse.list** → Display **ModificationRule[]** in table
4. System admin clicks create → Open form with **CreateRuleRequest** fields
5. System admin submits create form → API call: `POST /modification-rules` with **CreateRuleRequest** → Create **ModificationRule**
6. System admin clicks edit → Open form with current rule values (endpoint disabled)
7. System admin submits update form → API call: `PUT /modification-rules/{endpoint}` with **UpdateRuleRequest** → Update **ModificationRule**
8. System admin clicks delete → API call: `DELETE /modification-rules/{endpoint}` → Delete **ModificationRule**

### Rule-Based Review (Backend Process)

1. Data submission received at endpoint → **ReviewLogRecord** created
2. System matches **ReviewLogRecord.endpoint** with **ModificationRule.endpoint**
3. System applies matching **ModificationRule** rules to evaluate/modify data
4. System sets **ReviewLogRecord.status** based on rule evaluation
5. **ReviewLogRecord** stored with updated status

## API Data Mapping

### Review Log Request Parameters

All modules use the same request parameters:

- `page` → `page` (query parameter)
- `limit` → `limit` (query parameter)
- `user_id` → `user_id` (query parameter, if provided)
- `status` → `status` (query parameter, if provided)
- `created_at_from` → `created_at_from` (query parameter, format: YYYY-MM-DD HH:mm:ss, if provided)
- `created_at_to` → `created_at_to` (query parameter, format: YYYY-MM-DD HH:mm:ss, if provided)

### Review Log Response Mapping

All modules use the same response structure:

- API response `data.list[]` → **ReviewLogRecord[]**
- API response `data.total` → total count

### Rule Management Request Parameters

List endpoint:

- `page` → `page` (query parameter)
- `limit` → `limit` (query parameter)
- `endpoint` → `endpoint` (query parameter, if provided)
- `enabled` → `enabled` (query parameter, if provided)

Create endpoint:

- Request body → **CreateRuleRequest**

Update endpoint:

- `{endpoint}` → URL path parameter (identifies rule to update)
- Request body → **UpdateRuleRequest** (endpoint not included)

Delete endpoint:

- `{endpoint}` → URL path parameter (identifies rule to delete)

### Rule Management Response Mapping

List endpoint:

- API response `data.list[]` → **ModificationRule[]**
- API response `data.total` → total count

Create/Update endpoints:

- API response → Success/error response

## Module-Specific API Endpoints

### New Modules - Review Log Endpoints

1. Personnel Qualification Information: `GET /edi/supplierEmployee/audits`
2. Attachment Data: `GET /edi/supplierProAttachmentData/audits`
3. Supplier Basic Information: `GET /edi/supplierInfo/audits`
4. Process Control Quality Data: `GET /edi/supplierProCps/audits`
5. Production Scheduling Data: `GET /edi/supplierProScheduling/audits`
6. Defect Business Data: `GET /edi/supplierProFlaw/audits`
7. Purchase Order Risk Confirmation: `GET /edi/supplierConPo/audits`

### Existing Modules - Review Log Endpoints

All existing modules continue using their current endpoints with `/audits` path:

- Material Master Data: `GET /edi/supplierProMaterialData/audits`
- BOM Master Data: `GET /edi/supplierBom/audits`
- Incoming Inspection Data: `GET /edi/supplierProMaterialStock/audits`
- Process Route: `GET /edi/supplierProProcess/audits`
- Station First Pass Rate: `GET /edi/supplierProStationFirstPassyield/audits`
- OEE Time Details: `GET /edi/supplierProOeeTimeDetails/audits`
- Process Equipment: `GET /edi/supplierProProcessEquipment/audits`
- Product First Pass Rate: `GET /edi/supplierProFirstPassyield/audits`
- OEE Achievement Rate: `GET /edi/supplierProOeeAchievementRate/audits`
- Supplier Finished Product Inventory Data: `GET /edi/supplierSinvData/audits`

### Rule Management Endpoints

- List: `GET /modification-rules`
- Create: `POST /modification-rules`
- Update: `PUT /modification-rules/{endpoint}`
- Delete: `DELETE /modification-rules/{endpoint}`
