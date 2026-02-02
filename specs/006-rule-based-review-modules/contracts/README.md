# API Contracts: Rule-Based Review System

This directory contains OpenAPI specifications for the rule-based review system APIs.

## Contract Files

### Review Logs API

- `review-logs-api.yaml`: Unified API specification for all review log endpoints
  - Pattern: `GET /edi/{endpoint}/audits`
  - Supports all data modules (existing and new)
  - Query parameters: page, limit, user_id, status, created_at_from, created_at_to
  - Response format: Standardized structure with total and list fields

### Modification Rules API

- `modification-rules-api.yaml`: API specification for rule management
  - List: `GET /modification-rules`
  - Create: `POST /modification-rules`
  - Update: `PUT /modification-rules/{endpoint}`
  - Delete: `DELETE /modification-rules/{endpoint}`
  - Role-based access: Only system administrators can access
  - Endpoint field is immutable after creation

## Module Endpoints

### New Modules

| Module | Route Path | API Endpoint |
| --- | --- | --- |
| Personnel Qualification Information | `/supplier_employee/audits` | `supplierEmployee` |
| Attachment Data | `/supplier_pro_attachment_data/audits` | `supplierProAttachmentData` |
| Supplier Basic Information | `/supplier_info/audits` | `supplierInfo` |
| Process Control Quality Data | `/supplier_pro_cps/audits` | `supplierProCps` |
| Production Scheduling Data | `/supplier_pro_schedue/audits` | `supplierProScheduling` |
| Defect Business Data | `/supplier_pro_flaw/audits` | `supplierProFlaw` |
| Purchase Order Risk Confirmation | `/supplier_con_po/audits` | `supplierConPo` |

### Existing Modules

All existing modules continue using their current endpoints with `/audits` path. Endpoints are parsed from current API usage.

## Request Parameters

### Review Log Endpoints

All review log endpoints accept the same query parameters:

- `page` (integer, optional): Page number (default: 1, minimum: 1)
- `limit` (integer, optional): Records per page (default: 20, minimum: 1, maximum: 100)
- `user_id` (integer, optional): Filter by user ID
- `status` (string, optional): Filter by submission status ("success" or "failure")
- `created_at_from` (string, optional): Filter records created from this date/time (format: YYYY-MM-DD HH:mm:ss)
- `created_at_to` (string, optional): Filter records created up to this date/time (format: YYYY-MM-DD HH:mm:ss)

### Rule Management Endpoints

**List Rules**:

- `page` (integer, optional): Page number
- `limit` (integer, optional): Records per page
- `endpoint` (string, optional): Filter by endpoint identifier
- `enabled` (boolean, optional): Filter by enabled status

**Create Rule**:

- `endpoint` (string, required): API endpoint identifier
- `rules` (object, required): Rule definition with modifications array
- `enabled` (boolean, required): Whether rule is active

**Update Rule**:

- `rules` (object, required): Rule definition with modifications array
- `enabled` (boolean, required): Whether rule is active
- Note: `endpoint` comes from URL path and cannot be modified

## Response Structure

### Review Log Response

```json
{
  "total": 100,
  "list": [
    {
      "id": 835,
      "user_id": 1,
      "user": {
        "username": "john_doe",
        "nickname": "John Doe"
      },
      "status": "success",
      "endpoint": "supplierBom",
      "payload": {
        "list": [],
        "total": 8
      },
      "response": {},
      "created_at": "2025-12-11T10:12:27Z",
      "updated_at": "2025-12-11T10:12:27Z"
    }
  ]
}
```

### Rule Management Response

```json
{
  "code": 200,
  "msg": "OK",
  "data": {
    "total": 1,
    "list": [
      {
        "id": 1,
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
        "enabled": true,
        "created_at": "2025-12-18T06:50:08Z",
        "updated_at": "2025-12-18T06:50:08Z"
      }
    ]
  }
}
```

## Authentication

All rule management endpoints require:

- Bearer token authentication
- System administrator role (`sys_administrator`)

Review log endpoints use standard authentication (no special role required).

## Error Responses

All endpoints return standardized error responses:

```json
{
  "code": 400,
  "msg": "Bad Request",
  "error": "Detailed error message"
}
```

Common error codes:

- `400`: Bad Request (invalid parameters)
- `401`: Unauthorized (missing or invalid token)
- `403`: Forbidden (insufficient permissions)
- `404`: Not Found (resource doesn't exist)
- `500`: Internal Server Error
