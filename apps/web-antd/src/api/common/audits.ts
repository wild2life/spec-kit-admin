/**
 * Shared Audit API Utility
 * Provides a unified function for fetching audit logs across all data modules
 */

import type { ApiTableResponse, AuditRecord, FilterCriteria } from './types';

import { requestClient } from '#/api/request';

/**
 * Query parameters for audit API requests
 * Extends FilterCriteria with additional audit-specific parameters
 */
export interface AuditQueryParams extends FilterCriteria {
  page?: number;
  limit?: number;
  user_id?: null | string;
  status?: null | string;
  created_at_from?: null | string;
  created_at_to?: null | string;
}

/**
 * Get audit log records for a specific endpoint
 *
 * @param endpoint - API endpoint identifier (e.g., 'supplierBom', 'supplierProProcessEquipment')
 * @param params - Query parameters for filtering and pagination
 * @returns Paginated list of audit records
 *
 * @example
 * ```typescript
 * const response = await getAuditsApi('supplierBom', {
 *   page: 1,
 *   limit: 10,
 *   user_id: '123',
 *   status: 'success',
 * });
 * ```
 */
export async function getAuditsApi(endpoint: string, params: AuditQueryParams) {
  return requestClient.get<ApiTableResponse<AuditRecord>>(
    `/edi/${endpoint}/audits`,
    {
      params,
    },
  );
}
