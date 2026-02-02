/**
 * useAuditLog Composable Types
 * Type definitions for the shared audit log composable
 */

import type { AuditRecord, ReviewRecord } from '#/api/common';

/**
 * Configuration for an audit module
 *
 * Used to customize the composable behavior for each module.
 * This is the only configuration needed to add a new audit module.
 *
 * **Extension Points:**
 * - `endpoint`: Must match a value from ENDPOINT_OPTIONS constant
 * - `i18nPrefix`: Used for form labels (`{i18nPrefix}.filters.{field}`) and table columns (`{i18nPrefix}.table.{field}`)
 * - `slots`: Optional custom renderers for payload/response cells (future enhancement)
 *
 * @example
 * ```typescript
 * // Basic configuration - only endpoint and i18n prefix needed (uses default 'list' field)
 * const config: AuditModuleConfig = {
 *   endpoint: 'supplierBom',
 *   i18nPrefix: 'bomMasterData',
 * };
 *
 * // For modules using 'parentList' instead of 'list'
 * const configWithParentList: AuditModuleConfig = {
 *   endpoint: 'someModule',
 *   i18nPrefix: 'someModule',
 *   tableField: 'parentList', // Use 'parentList' instead of default 'list'
 * };
 *
 * // With custom slots (optional, for future customization)
 * const configWithSlots: AuditModuleConfig = {
 *   endpoint: 'supplierBom',
 *   i18nPrefix: 'bomMasterData',
 *   slots: {
 *     payload: (record) => h(Button, { onClick: () => handlePayload(record) }, 'Custom'),
 *   },
 * };
 * ```
 */
export interface AuditModuleConfig {
  /**
   * API endpoint identifier (e.g., 'supplierBom', 'supplierProProcessEquipment')
   * Used to construct API URL: `/edi/{endpoint}/audits`
   * Should match a value from ENDPOINT_OPTIONS constant
   */
  endpoint: string;
  /**
   * i18n key prefix for translations (e.g., 'bomMasterData', 'processEquipment')
   * Used for:
   * - Form labels: `{i18nPrefix}.filters.{fieldName}`
   * - Table columns: `{i18nPrefix}.table.{fieldName}`
   * - Drawer titles: `{i18nPrefix}.table.{fieldName}`
   */
  i18nPrefix: string;
  /**
   * Optional field name in payload for table view (default: 'list')
   * Some modules use 'parentList' instead of 'list' for the array field
   * This field name is used to extract the array data for dynamic table column generation
   */
  tableField?: string;
  /**
   * Optional custom API function to override default getAuditsApi
   * If provided, this function will be used instead of getAuditsApi for fetching data
   * Useful for reviews pages that use getReviewsApi instead of getAuditsApi
   * Function signature: (endpoint: string, params: any) => Promise<ApiTableResponse<AuditRecord | ReviewRecord>>
   * Note: For reviews pages, ReviewRecord will be mapped to AuditRecord format internally
   */
  getAuditsApi?: (
    endpoint: string,
    params: Record<string, unknown>,
  ) => Promise<{ list: (AuditRecord | ReviewRecord)[]; total: number }>;
  /**
   * Optional status options for the status filter dropdown
   * If not provided, defaults to REVIEW_LOG_STATUS_OPTIONS (success/failure)
   * For reviews pages, should use REVIEW_STATUS_OPTIONS (approved/pending)
   */
  statusOptions?: ReadonlyArray<{
    readonly label: string;
    readonly value: string;
  }>;
  /**
   * Optional custom slot renderers for table cells
   * Allows modules to override default "View JSON" button rendering
   * (Future enhancement - currently not used, modules provide slots in template)
   */
  slots?: {
    payload?: (record: AuditRecord) => any;
    response?: (record: AuditRecord) => any;
  };
  /**
   * Optional field name mapping for drawer titles
   * Maps internal field names ('payload'/'response') to actual field names for i18n keys
   * Used when the actual API fields are different (e.g., 'original_payload'/'modified_payload')
   * Example: { payload: 'originalPayload', response: 'modifiedPayload' }
   * This will use i18n keys: {i18nPrefix}.table.originalPayload and {i18nPrefix}.table.modifiedPayload
   */
  fieldTitleMap?: {
    payload?: string;
    response?: string;
  };
}

/**
 * Table column configuration
 * Used for dynamically generated table columns from payload.list
 */
export interface TableColumnConfig {
  /** Field name in the data object */
  dataIndex: string;
  /** Unique key for the column (usually same as dataIndex) */
  key: string;
  /** Column header text (i18n translated or field name) */
  title: string;
  /** Whether to show ellipsis for long text */
  ellipsis: boolean;
  /** Column width in pixels */
  width: number;
}

/**
 * State for JSON editor drawer
 * Manages the state of the JSON editor when viewing payload/response
 */
export interface JsonEditorState {
  /** JSON content to display in editor (stringified) */
  editingJson: null | string;
  /** Which field is being viewed ('payload' or 'response') */
  editingField: 'payload' | 'response' | null;
  /** The audit record being viewed */
  editingRecord: AuditRecord | null;
  /** Dynamically generated table columns for payload.list */
  dynamicTableColumns: TableColumnConfig[];
}
