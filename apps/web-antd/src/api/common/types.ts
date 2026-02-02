/**
 * Common API Types
 * Shared types used across multiple data modules
 */

import type { User } from '../core';

/**
 * Base Record interface for all data modules
 * All module-specific records extend this base structure
 */
export interface BaseDataRecord {
  id: string;
  userId: string;
  user: User;
  endpoint: string;
  created_at: string;
  updated_at?: string;
  status: string;
  modified_payload: Record<string, unknown>;
  original_payload: Record<string, unknown>;
  review_comment: string;
  reason: string;
}

/**
 * Filter Criteria for querying data records
 */
export interface FilterCriteria {
  userId?: null | string;
  status?: null | string;
  created_at_from?: null | string;
  created_at_to?: null | string;
  page?: number;
  limit?: number;
}

/**
 * API Table Response structure
 */
export interface ApiTableResponse<T = BaseDataRecord> {
  total: number;
  list: T[];
}

/**
 * Audit Record - actual structure returned by audits API
 */
export interface AuditRecord {
  id: number;
  updated_at: string;
  created_at: string;
  user_id: number;
  user: User;
  status: string;
  endpoint: string;
  payload: Record<string, unknown>;
  response: Record<string, unknown>;
}

/**
 * Review Record - actual structure returned by reviews API
 */
export interface ReviewRecord {
  id: number;
  updated_at: string;
  created_at: string;
  user_id: number;
  user: User;
  status: string;
  endpoint: string;
  original_payload: Record<string, unknown>;
  modified_payload?: Record<string, unknown>;
  review_comment?: string;
  reason?: string;
}
