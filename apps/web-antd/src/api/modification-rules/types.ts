/**
 * Modification Rules API Types
 */

/**
 * Modification rule definition
 */
export interface Modification {
  field: string;
  value: unknown;
  condition: string;
}

/**
 * Rules object containing modifications array
 */
export interface Rules {
  modifications: Modification[];
}

/**
 * Modification Rule entity
 */
export interface ModificationRule {
  id: number;
  endpoint: string;
  rules: Rules;
  enabled: boolean;
  created_at: string;
  updated_at: string;
}

/**
 * Filter criteria for querying modification rules
 */
export interface RuleFilterCriteria {
  page?: number;
  limit?: number;
  endpoint?: string;
  enabled?: boolean;
}

/**
 * API response for modification rules list
 */
export interface ModificationRulesResponse {
  code: number;
  msg: string;
  data: {
    list: ModificationRule[];
    total: number;
  };
}

/**
 * Create rule request
 */
export interface CreateRuleRequest {
  endpoint: string;
  rules: Rules;
  enabled: boolean;
}

/**
 * Update rule request (endpoint not included - immutable)
 */
export interface UpdateRuleRequest {
  rules: Rules;
  enabled: boolean;
}

/**
 * Endpoint enum item from API
 */
export interface EndpointEnumItem {
  endpoint: string;
  description: string;
}
