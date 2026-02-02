/**
 * SupplierConMmrp Submit API
 * API function for submitting supplierConMmrp review form data
 */

import type { SupplierConMmrpSubmitPayload } from '#/components/supplier-con-mmrp-form/types';

import { requestClient } from '#/api/request';

/**
 * Submit supplierConMmrp review form data
 *
 * @param payload - Form data payload matching SupplierConMmrpSubmitPayload structure
 * @returns Response data with review record information
 *
 * @example
 * ```typescript
 * const response = await submitSupplierConMmrpApi({
 *   data: [{
 *     supplierCode: "9GE",
 *     releaseEdition: "2025121301",
 *     materialCode: "IMBV21000262",
 *     plantId: "1000",
 *     feedbackResults: "1",
 *     ventureType: "生产节拍不足",
 *     ventureSpecific: "生产节拍无法满足峰值需求",
 *     measures: "增加生产线，延长工作时间",
 *     startMonth: "2025-08",
 *     quantityMeet1: 0,
 *     // ... other fields
 *   }]
 * });
 * ```
 */
export async function submitSupplierConMmrpApi(
  payload: SupplierConMmrpSubmitPayload,
) {
  return requestClient.post('/edi/supplierConMmrp/submit', payload);
}
