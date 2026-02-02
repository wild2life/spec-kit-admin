import type {
  CreateRuleRequest,
  EndpointEnumItem,
  ModificationRulesResponse,
  RuleFilterCriteria,
  UpdateRuleRequest,
} from './types';

import { requestClient } from '#/api/request';

export namespace ModificationRulesApi {
  export interface QueryParams extends RuleFilterCriteria {
    page?: number;
    limit?: number;
    endpoint?: string;
    enabled?: boolean;
  }
}

/**
 * List modification rules
 * @param params Query parameters
 * @returns Paginated list of modification rules
 */
export async function getModificationRulesApi(
  params: ModificationRulesApi.QueryParams,
) {
  return requestClient.get<ModificationRulesResponse>('/modification-rules', {
    params,
  });
}

/**
 * Create a new modification rule
 * @param data Rule data
 * @returns Created rule
 */
export async function createModificationRuleApi(
  data: CreateRuleRequest,
): Promise<ModificationRulesResponse> {
  return requestClient.post<ModificationRulesResponse>(
    '/modification-rules',
    data,
  );
}

/**
 * Update an existing modification rule
 * @param endpoint Endpoint identifier (from URL path, cannot be modified)
 * @param data Rule data (endpoint not included)
 * @returns Updated rule
 */
export async function updateModificationRuleApi(
  endpoint: string,
  data: UpdateRuleRequest,
): Promise<ModificationRulesResponse> {
  return requestClient.put<ModificationRulesResponse>(
    `/modification-rules/${endpoint}`,
    data,
  );
}

/**
 * Delete a modification rule
 * @param endpoint Endpoint identifier
 * @returns Success response
 */
export async function deleteModificationRuleApi(
  endpoint: string,
): Promise<{ code: number; msg: string }> {
  return requestClient.delete(`/modification-rules/${endpoint}`);
}

/**
 * Get endpoint enums
 * @returns List of endpoint enum items
 */
export async function getEndpointEnumsApi(): Promise<EndpointEnumItem[]> {
  return requestClient.get<EndpointEnumItem[]>('/modification-rules/enums');
}
