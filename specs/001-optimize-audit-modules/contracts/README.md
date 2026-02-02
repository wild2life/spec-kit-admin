# API Contracts: Optimize Audit Modules Code Reuse

This directory contains API contracts for the shared audit log functionality.

## Contract Files

### Shared Audit API

- `shared-audit-api.md`: Contract for the shared audit API utility function

### Composable API

- `use-audit-log-composable.md`: Contract for the `useAuditLog` composable interface

## API Endpoint Pattern

All audit modules use the same API endpoint pattern:

```
GET /edi/{endpoint}/audits
```

Where `{endpoint}` is the module identifier (e.g., `supplierBom`, `supplierProProcessEquipment`).

## Request Parameters

All audit endpoints accept the same query parameters:

- `page` (integer, optional): Page number (default: 1, minimum: 1)
- `limit` (integer, optional): Records per page (default: 10, minimum: 1, maximum: 100)
- `user_id` (string, optional): Filter by user ID
- `status` (string, optional): Filter by status ('success' or 'failure')
- `created_at_from` (string, optional): Filter records created from this date/time (format: YYYY-MM-DD HH:mm:ss)
- `created_at_to` (string, optional): Filter records created up to this date/time (format: YYYY-MM-DD HH:mm:ss)

## Response Structure

All endpoints return the same response structure:

```json
{
  "total": 100,
  "list": [
    {
      "id": 835,
      "updated_at": "2025-12-11T10:12:27Z",
      "created_at": "2025-12-11T10:12:27Z",
      "user_id": 1,
      "user": {
        "nickname": "",
        "username": "",
        ...
      },
      "status": "success",
      "endpoint": "supplierBom",
      "payload": {
        "list": [],
        "total": 8,
        ...
      },
      "response": {}
    }
  ]
}
```

## Module Endpoints

All endpoint identifiers are defined in `ENDPOINT_OPTIONS` constant:

- `supplierProMaterialData` - Material Master Data
- `supplierBom` - BOM Master Data
- `supplierProMaterialStock` - Incoming Inspection Data
- `supplierProProcess` - Process Route
- `supplierProStationFirstPassyield` - Station First Pass Rate
- `supplierProOeeTimeDetails` - OEE Time Details
- `supplierProProcessEquipment` - Process Equipment
- `supplierProFirstPassyield` - Product First Pass Rate
- `supplierProOeeAchievementRate` - OEE Achievement Rate
- `supplierSinvData` - Supplier Finished Product Inventory Data
- `supplierEmployee` - Personnel Qualification Information
- `supplierProAttachmentData` - Attachment Data
- `supplierInfo` - Supplier Basic Information
- `supplierProCps` - Process Control Quality Data
- `supplierProScheduling` - Production Scheduling Data
- `supplierProFlaw` - Defect Business Data
- `supplierConPo` - Purchase Order Risk Confirmation
