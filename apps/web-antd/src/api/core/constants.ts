/**
 * Core API Constants
 * Shared constants used across multiple data modules
 */

/**
 * Status options for review log filters (audits pages)
 */
export const REVIEW_LOG_STATUS_OPTIONS = [
  {
    label: '成功',
    value: 'success',
  },
  {
    label: '失败',
    value: 'failure',
  },
] as const;

/**
 * Status options for manual review filters (reviews pages)
 */
export const REVIEW_STATUS_OPTIONS = [
  {
    label: '已批准',
    value: 'approved',
  },
  {
    label: '待处理',
    value: 'pending',
  },
  {
    label: '已拒绝',
    value: 'rejected',
  },
] as const;
