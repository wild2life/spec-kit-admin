/**
 * Common Reviews API
 * Shared API functions used across multiple data modules
 */

import type { ApiTableResponse, FilterCriteria, ReviewRecord } from './types';

import { requestClient } from '#/api/request';

/**
 * Query parameters for reviews API requests
 * Extends FilterCriteria with additional review-specific parameters
 */
export interface ReviewQueryParams extends FilterCriteria {
  page?: number;
  limit?: number;
  user_id?: null | string;
  status?: null | string;
  created_at_from?: null | string;
  created_at_to?: null | string;
}

/**
 * Get review records for a specific endpoint
 *
 * @param endpoint - API endpoint identifier (e.g., 'supplierProFirstPassyield', 'supplierConMmrp')
 * @param params - Query parameters for filtering and pagination
 * @returns Paginated list of review records (invalid/pending records requiring manual review)
 *
 * @example
 * ```typescript
 * const response = await getReviewsApi('supplierProFirstPassyield', {
 *   page: 1,
 *   limit: 10,
 *   user_id: '123',
 *   status: 'pending',
 * });
 * ```
 */
export async function getReviewsApi(
  endpoint: string,
  params?: ReviewQueryParams,
) {
  return requestClient.get<ApiTableResponse<ReviewRecord>>(
    `/edi/${endpoint}/reviews`,
    {
      params,
    },
  );
}

/**
 * Submit modified payload for review
 * This is a unified API used across all data modules
 * @param reviewId Review ID
 * @param payload Modified payload (JSON content)
 * @returns Response data
 */
export async function submitReviewApi(
  reviewId: string,
  payload: Record<string, unknown>,
) {
  return requestClient.post<Record<string, unknown>>(
    `/edi/submit-reviews/${reviewId}`,
    payload,
  );
}
