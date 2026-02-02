# API Contracts: Additional MES Data Modules

This directory contains OpenAPI specifications for all 8 data modules.

## Contract Files

### Shared Contracts

- `submit-reviews-api.yaml`: Shared submit API endpoint used by all 8 modules

### Module-Specific Contracts

Each module has two API endpoints following the same pattern:

1. **Audits API** (Review Log): `GET /edi/{module}/audits`
2. **Reviews API** (Manual Review): `GET /edi/{module}/reviews`

All modules follow the same request/response structure. The only difference is the module identifier in the URL path.

## Module API Identifiers

| Module | Route Path | API Identifier |
| --- | --- | --- |
| BOM Master Data | `/sqe_supplier_bom` | `supplierBom` |
| Incoming Inspection Data | `/pro_material_stock` | `supplierProMaterialStock` |
| Process Route | `/supplier_pro_process_sub` | `supplierProProcess` |
| Station First Pass Rate | `/supplier_pro_station_first_passyield` | `supplierProStationFirstPassyield` |
| OEE Time Details | `/supplier_pro_oee_time_details` | `supplierProOeeTimeDetails` |
| Process Equipment | `/supplier_pro_process_equipment` | `supplierProProcessEquipment` |
| Product First Pass Rate | `/supplier_pro_first_passyield` | `supplierProFirstPassyield` |
| OEE Achievement Rate | `/supplier_pro_oee_achievement_rate` | `supplierProOeeAchievementRate` |

## Request Parameters (All Endpoints)

All audits and reviews endpoints accept the same query parameters:

- `page` (integer, optional): Page number (default: 1, minimum: 1)
- `limit` (integer, optional): Records per page (default: 20, minimum: 1, maximum: 100)
- `user_id` (string, optional): Filter by user ID
- `status` (string, optional): Filter by submission status (pending, approved, rejected, submitted, corrected)
- `created_at_from` (string, optional): Filter records created from this date/time (format: YYYY-MM-DD HH:mm:ss)
- `created_at_to` (string, optional): Filter records created up to this date/time (format: YYYY-MM-DD HH:mm:ss)

## Response Structure (All Endpoints)

All endpoints return the same response structure:

```json
{
  "code": 0,
  "data": {
    "list": [...],
    "total": 100
  },
  "message": "Success"
}
```

## Example Contract Files

Example contract files are provided for:

- `bom-master-data-audits-api.yaml`: BOM Master Data audits endpoint (example)
- `bom-master-data-reviews-api.yaml`: BOM Master Data reviews endpoint (example)

All other modules follow the exact same pattern, only the URL path changes.

## Base URL

All API endpoints use the base URL: `https://edi.imotion.ai/api/v1`
