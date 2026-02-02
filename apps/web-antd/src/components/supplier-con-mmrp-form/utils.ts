/**
 * Utility functions for SupplierConMmrp form component
 */

import type {
  OriginalPayloadDataItem,
  SupplierConMmrpFormData,
  SupplierConMmrpSubmitPayload,
} from './types';

import dayjs from 'dayjs';

/**
 * Transform form data to API payload structure
 * - Wraps form data in data array
 * - Only includes conditional fields when feedbackResults = "1"
 * - Ensures all numeric fields are numbers
 */
export function transformFormDataToPayload(
  formData: SupplierConMmrpFormData,
): SupplierConMmrpSubmitPayload {
  // Convert startMonth to string format if it's a dayjs object
  const startMonth =
    typeof formData.startMonth === 'string'
      ? formData.startMonth
      : dayjs(formData.startMonth).format('YYYY-MM');

  const payloadItem: SupplierConMmrpSubmitPayload['data'][0] = {
    supplierCode: formData.supplierCode,
    releaseEdition: formData.releaseEdition,
    materialCode: formData.materialCode,
    plantId: formData.plantId,
    feedbackResults: formData.feedbackResults,
    startMonth,
    quantityMeet1: Number(formData.quantityMeet1),
    quantityMeet2: Number(formData.quantityMeet2),
    quantityMeet3: Number(formData.quantityMeet3),
    quantityMeet4: Number(formData.quantityMeet4),
    quantityMeet5: Number(formData.quantityMeet5),
    quantityMeet6: Number(formData.quantityMeet6),
    quantityMeet7: Number(formData.quantityMeet7),
    quantityMeet8: Number(formData.quantityMeet8),
    quantityMeet9: Number(formData.quantityMeet9),
    quantityMeet10: Number(formData.quantityMeet10),
    quantityMeet11: Number(formData.quantityMeet11),
    quantityMeet12: Number(formData.quantityMeet12),
  };

  // Only include conditional fields when feedbackResults is "1"
  if (formData.feedbackResults === '1') {
    payloadItem.ventureType = formData.ventureType;
    payloadItem.ventureSpecific = formData.ventureSpecific;
    payloadItem.measures = formData.measures;
  }

  return {
    data: [payloadItem],
  };
}

/**
 * Map original_payload.data[0] to form data structure
 * - Extracts first item from data array
 * - Maps API field names to form field names (direct mapping, same names)
 * - Handles missing/null values with defaults
 */
export function mapOriginalPayloadToFormData(
  originalPayload: null | undefined | { data?: OriginalPayloadDataItem[] },
): SupplierConMmrpFormData {
  const dataItem = originalPayload?.data?.[0] || {};

  // Convert startMonth string to dayjs object for DatePicker component
  // DatePicker expects dayjs object when value is set
  const startMonth: dayjs.Dayjs | string = dataItem.startMonth
    ? dayjs(dataItem.startMonth, 'YYYY-MM')
    : '';

  // Map with defaults for missing/null values
  return {
    supplierCode: dataItem.supplierCode || '',
    releaseEdition: dataItem.releaseEdition || '',
    materialCode: dataItem.materialCode || '',
    plantId: dataItem.plantId || '',
    feedbackResults: (dataItem.feedbackResults as '0' | '1') || '0',
    ventureType: dataItem.ventureType || undefined,
    ventureSpecific: dataItem.ventureSpecific || undefined,
    measures: dataItem.measures || undefined,
    startMonth,
    quantityMeet1: dataItem.quantityMeet1 ?? 0,
    quantityMeet2: dataItem.quantityMeet2 ?? 0,
    quantityMeet3: dataItem.quantityMeet3 ?? 0,
    quantityMeet4: dataItem.quantityMeet4 ?? 0,
    quantityMeet5: dataItem.quantityMeet5 ?? 0,
    quantityMeet6: dataItem.quantityMeet6 ?? 0,
    quantityMeet7: dataItem.quantityMeet7 ?? 0,
    quantityMeet8: dataItem.quantityMeet8 ?? 0,
    quantityMeet9: dataItem.quantityMeet9 ?? 0,
    quantityMeet10: dataItem.quantityMeet10 ?? 0,
    quantityMeet11: dataItem.quantityMeet11 ?? 0,
    quantityMeet12: dataItem.quantityMeet12 ?? 0,
  };
}
