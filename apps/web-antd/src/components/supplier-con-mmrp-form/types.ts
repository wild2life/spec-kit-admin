/**
 * TypeScript types for SupplierConMmrp form component
 */

import type { Dayjs } from 'dayjs';

/**
 * Form data structure used internally by the form component
 */
export interface SupplierConMmrpFormData {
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
  startMonth: Dayjs | string; // Required: Format yyyy-MM (e.g., "2025-08") or dayjs object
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

/**
 * API request payload structure for /edi/supplierConMmrp/submit
 */
export interface SupplierConMmrpSubmitPayload {
  data: Array<{
    feedbackResults: '0' | '1';
    materialCode: string;
    measures?: string; // Only included when feedbackResults = "1"
    plantId: string;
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
    releaseEdition: string;
    startMonth: string;
    supplierCode: string;
    ventureSpecific?: string; // Only included when feedbackResults = "1"
    ventureType?: string; // Only included when feedbackResults = "1"
  }>;
}

/**
 * Data structure from original_payload.data when pre-populating the form
 */
export interface OriginalPayloadDataItem {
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
}
