# Data Model: Form-Based Editor for SupplierConMmrp Module

**Feature**: 008-mmrp-form-editor  
**Date**: 2025-01-24

## Overview

This document defines the data structures for the supplierConMmrp form editor, including form field data, validation rules, and API payload structures.

## Entities

### SupplierConMmrpFormData

Represents the form data structure used internally by the form component.

**Type**: TypeScript interface

```typescript
interface SupplierConMmrpFormData {
  // Basic Information Section
  supplierCode: string; // Required: Supplier code
  releaseEdition: string; // Required: Release edition from M+6 month material requirement plan
  materialCode: string; // Required: Chery part number
  plantId: string; // Required: Plant code

  // Feedback & Risk Section
  feedbackResults: '0' | '1'; // Required: "0" = no exception, "1" = exception
  ventureType?: string; // Conditionally required: Only when feedbackResults = "1"
  // Values: "生产节拍不足" | "人员不足" | "原材料不足" | "设备异常" | "其他"
  ventureSpecific?: string; // Conditionally required: Only when feedbackResults = "1"
  // Description of specific risk
  measures?: string; // Conditionally required: Only when feedbackResults = "1"
  // Description of countermeasures

  // Time & Quantities Section
  startMonth: string; // Required: Format yyyy-MM (e.g., "2025-08")
  quantityMeet1: number; // Required: Quantity meet for start month
  quantityMeet2: number; // Required: Quantity meet for month +1
  quantityMeet3: number; // Required: Quantity meet for month +2
  quantityMeet4: number; // Required: Quantity meet for month +3
  quantityMeet5: number; // Required: Quantity meet for month +4
  quantityMeet6: number; // Required: Quantity meet for month +5
  quantityMeet7: number; // Required: Quantity meet for month +6
  quantityMeet8: number; // Required: Quantity meet for month +7
  quantityMeet9: number; // Required: Quantity meet for month +8
  quantityMeet10: number; // Required: Quantity meet for month +9
  quantityMeet11: number; // Required: Quantity meet for month +10
  quantityMeet12: number; // Required: Quantity meet for month +11
}
```

**Validation Rules**:

1. **Required Fields** (always):
   - supplierCode: Non-empty string
   - releaseEdition: Non-empty string
   - materialCode: Non-empty string
   - plantId: Non-empty string
   - feedbackResults: Must be "0" or "1"
   - startMonth: Must match format yyyy-MM (e.g., "2025-08")
   - quantityMeet1-12: Must be numeric (integer or decimal)

2. **Conditionally Required Fields** (when feedbackResults = "1"):
   - ventureType: Must be one of: "生产节拍不足", "人员不足", "原材料不足", "设备异常", "其他"
   - ventureSpecific: Non-empty string
   - measures: Non-empty string

3. **Format Validation**:
   - startMonth: Must be valid date in yyyy-MM format
   - quantityMeet1-12: Must be valid numbers (accepts integers and decimals)

### SupplierConMmrpSubmitPayload

Represents the API request payload structure for `/edi/supplierConMmrp/submit`.

**Type**: TypeScript interface

```typescript
interface SupplierConMmrpSubmitPayload {
  data: Array<{
    supplierCode: string;
    releaseEdition: string;
    materialCode: string;
    plantId: string;
    feedbackResults: '0' | '1';
    ventureType?: string; // Only included when feedbackResults = "1"
    ventureSpecific?: string; // Only included when feedbackResults = "1"
    measures?: string; // Only included when feedbackResults = "1"
    startMonth: string;
    quantityMeet1: number;
    quantityMeet2: number;
    quantityMeet3: number;
    quantityMeet4: number;
    quantityMeet5: number;
    quantityMeet6: number;
    quantityMeet7: number;
    quantityMeet8: number;
    quantityMeet9: number;
    quantityMeet10: number;
    quantityMeet11: number;
    quantityMeet12: number;
  }>;
}
```

**Transformation Rules**:

1. Form data is wrapped in `data` array (single item array)
2. Conditional fields (ventureType, ventureSpecific, measures) are only included when `feedbackResults = "1"`
3. All numeric fields are converted to numbers (not strings)
4. Date format (startMonth) is validated before transformation

### OriginalPayloadData

Represents the data structure from `original_payload.data` when pre-populating the form.

**Type**: TypeScript interface (matches API response structure)

```typescript
interface OriginalPayloadData {
  data: Array<{
    supplierCode?: string;
    releaseEdition?: string;
    materialCode?: string;
    plantId?: string;
    feedbackResults?: '0' | '1';
    ventureType?: string;
    ventureSpecific?: string;
    measures?: string;
    startMonth?: string;
    quantityMeet1?: number;
    quantityMeet2?: number;
    quantityMeet3?: number;
    quantityMeet4?: number;
    quantityMeet5?: number;
    quantityMeet6?: number;
    quantityMeet7?: number;
    quantityMeet8?: number;
    quantityMeet9?: number;
    quantityMeet10?: number;
    quantityMeet11?: number;
    quantityMeet12?: number;
    // ... other fields that may exist but are not used in form
  }>;
}
```

**Pre-population Rules**:

1. Extract first item from `data` array: `original_payload.data[0]`
2. Map API field names to form field names (direct mapping, same names)
3. Handle missing/null values:
   - String fields: Default to empty string `""`
   - Number fields: Default to `0`
   - feedbackResults: Default to `"0"` if missing
4. Validate data structure before mapping (handle edge cases)

## State Transitions

### Form State

```
Initial State (Empty Form)
  ↓
[User fills form fields]
  ↓
[User changes feedbackResults to "1"]
  ↓
[Conditional fields become visible and required]
  ↓
[User fills conditional fields]
  ↓
[Form validation passes]
  ↓
[User submits form]
  ↓
[Data transformed to API payload]
  ↓
[API request sent]
  ↓
[Success: Form closes, grid refreshes]
  OR
[Error: Validation/API error displayed]
```

### Conditional Field Visibility

```
feedbackResults = "0" (无异常)
  → ventureType: hidden, not required
  → ventureSpecific: hidden, not required
  → measures: hidden, not required

feedbackResults = "1" (异常)
  → ventureType: visible, required
  → ventureSpecific: visible, required
  → measures: visible, required
```

## Validation Schema (Zod)

```typescript
import { z } from 'zod';

// Base schema with always-required fields
const baseSchema = z.object({
  supplierCode: z.string().min(1, 'Supplier code is required'),
  releaseEdition: z.string().min(1, 'Release edition is required'),
  materialCode: z.string().min(1, 'Material code is required'),
  plantId: z.string().min(1, 'Plant ID is required'),
  feedbackResults: z.enum(['0', '1'], {
    required_error: 'Feedback results is required',
  }),
  startMonth: z
    .string()
    .regex(/^\d{4}-\d{2}$/, 'Start month must be in yyyy-MM format'),
  quantityMeet1: z.number().min(0),
  quantityMeet2: z.number().min(0),
  quantityMeet3: z.number().min(0),
  quantityMeet4: z.number().min(0),
  quantityMeet5: z.number().min(0),
  quantityMeet6: z.number().min(0),
  quantityMeet7: z.number().min(0),
  quantityMeet8: z.number().min(0),
  quantityMeet9: z.number().min(0),
  quantityMeet10: z.number().min(0),
  quantityMeet11: z.number().min(0),
  quantityMeet12: z.number().min(0),
});

// Conditional schema refinement
const formSchema = baseSchema.refine(
  (data) => {
    if (data.feedbackResults === '1') {
      return (
        data.ventureType &&
        data.ventureSpecific &&
        data.measures &&
        ['生产节拍不足', '人员不足', '原材料不足', '设备异常', '其他'].includes(
          data.ventureType,
        )
      );
    }
    return true;
  },
  {
    message:
      'Venture type, venture specific, and measures are required when feedback results is "1"',
    path: ['feedbackResults'],
  },
);
```

## Relationships

- **SupplierConMmrpFormData** → **SupplierConMmrpSubmitPayload**: One-to-one transformation (form data to API payload)
- **OriginalPayloadData** → **SupplierConMmrpFormData**: One-to-one mapping (API data to form data for pre-population)
- **SupplierConMmrpFormData** → **Validation Schema**: Form data validated against Zod schema

## Edge Cases

1. **Missing original_payload.data**: Form initializes with empty/default values
2. **Invalid data structure**: Form handles gracefully with default values
3. **Null/undefined values**: Converted to appropriate defaults (empty string, 0, "0")
4. **Invalid date format in startMonth**: Validation error displayed
5. **Non-numeric quantityMeet values**: Validation error displayed
6. **feedbackResults changes during editing**: Conditional fields visibility updates reactively
7. **Form submission while validation errors exist**: Submission blocked, errors displayed
