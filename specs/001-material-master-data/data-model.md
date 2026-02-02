# Data Model: Material Master Data Module

**Date**: 2024-12-04  
**Feature**: Material Master Data Module

## Entities

### MaterialMasterDataRecord

Represents a single material master data entry from MES system.

**Attributes**:

- `id` (string, required): Unique identifier for the record
- `materialId` (string, required): Material identifier
- `materialName` (string, optional): Material name
- `materialProperties` (object, optional): Material properties/attributes (structure depends on API response)
- `userId` (string, required): ID of user who submitted/created the record
- `userName` (string, optional): Name of user who submitted/created the record
- `submissionStatus` (string, required): Current submission status (pending, approved, rejected, submitted, corrected, pushed_to_chery)
- `validationStatus` (string, required): Validation status (valid, invalid)
- `createdAt` (string, required): ISO 8601 timestamp of record creation
- `updatedAt` (string, optional): ISO 8601 timestamp of last update
- `submittedAt` (string, optional): ISO 8601 timestamp of submission
- `correctionHistory` (array, optional): Array of correction records (if applicable)

**Validation Rules**:

- `id` must be non-empty
- `materialId` must be non-empty
- `submissionStatus` must be one of: pending, approved, rejected, submitted, corrected, pushed_to_chery
- `validationStatus` must be either "valid" or "invalid"
- `createdAt` must be valid ISO 8601 date string

**State Transitions**:

- Initial state: `validationStatus: "invalid"`, `submissionStatus: "pending"`
- After manual correction: `validationStatus: "valid"`, `submissionStatus: "corrected"`
- After push to Chery: `submissionStatus: "pushed_to_chery"`

### FilterCriteria

Represents the combination of filter selections used to filter displayed records.

**Attributes**:

- `userId` (string | null, optional): Selected user ID filter
- `status` (string | null, optional): Selected submission status filter
- `createdAtFrom` (string | null, optional): Start date/time for time range filter (ISO 8601)
- `createdAtTo` (string | null, optional): End date/time for time range filter (ISO 8601)
- `page` (number, required): Current page number (default: 1)
- `limit` (number, required): Records per page (default: 20)

**Validation Rules**:

- `page` must be >= 1
- `limit` must be >= 1 and <= 100
- `createdAtFrom` must be before or equal to `createdAtTo` if both are provided
- Date strings must be valid ISO 8601 format

### ApiResponse

Represents the standard API response structure.

**Attributes**:

- `code` (number, required): Response code (0 for success)
- `data` (object, required): Response data
  - `list` (array, required): Array of MaterialMasterDataRecord
  - `total` (number, required): Total number of records matching filter
  - `page` (number, required): Current page number
  - `limit` (number, required): Records per page
- `message` (string, optional): Response message
- `error` (string, optional): Error message (if code !== 0)

**Validation Rules**:

- `code` 0 indicates success, non-zero indicates error
- `data.total` must be >= 0
- `data.list.length` must be <= `data.limit`

### User

Represents a system user (for filter dropdown).

**Attributes**:

- `id` (string, required): User ID
- `name` (string, required): User name
- `email` (string, optional): User email

**Note**: User list may be fetched from a separate API endpoint or included in filter options.

## Relationships

- **MaterialMasterDataRecord** belongs to **User** (via `userId`)
- **FilterCriteria** filters **MaterialMasterDataRecord** collection
- **ApiResponse** contains array of **MaterialMasterDataRecord**

## Data Flow

1. **Review Log Page**:
   - User applies filters → FilterCriteria
   - API call with FilterCriteria → ApiResponse
   - ApiResponse.data.list → Display MaterialMasterDataRecord[] in table

2. **Manual Review Page**:
   - User applies filters → FilterCriteria (only invalid records)
   - API call with FilterCriteria → ApiResponse
   - ApiResponse.data.list → Display MaterialMasterDataRecord[] in table
   - User edits record → Update MaterialMasterDataRecord
   - Submit → Push to Chery API → Update submissionStatus

## API Data Mapping

**Request Parameters** (mapped from FilterCriteria):

- `page` → `page`
- `limit` → `limit`
- `user_id` → `userId` (if provided)
- `status` → `status` (if provided)
- `created_at_from` → `createdAtFrom` (if provided, ISO 8601 format)
- `created_at_to` → `createdAtTo` (if provided, ISO 8601 format)

**Response Mapping**:

- API response `data.list[]` → MaterialMasterDataRecord[]
- API response `data.total` → total count
- API response `data.page` → current page
- API response `data.limit` → page size
