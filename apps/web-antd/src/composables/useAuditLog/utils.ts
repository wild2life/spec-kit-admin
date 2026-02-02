/**
 * useAuditLog Utility Functions
 * Shared utility functions for audit log functionality
 */

import type { TableColumnConfig } from './types';

import { $t } from '#/locales';

/**
 * Generate table columns from payload array data
 *
 * Extracts all unique fields from items in the specified array field (default: 'list')
 * and generates table column configurations with i18n translations.
 *
 * Supports both 'list' and 'parentList' field names (or any custom field name).
 *
 * @param payloadData - Payload data (may contain array field like 'list' or 'parentList')
 * @param i18nPrefix - i18n key prefix for translations (e.g., 'bomMasterData')
 * @param fieldName - Field name in payload containing the array (default: 'list')
 * @returns Array of table column configurations
 *
 * @example
 * ```typescript
 * // Using default 'list' field
 * const payload = {
 *   list: [
 *     { id: 1, name: 'Item 1', value: 100 },
 *     { id: 2, name: 'Item 2', value: 200 },
 *   ],
 * };
 * const columns = generateTableColumnsFromPayloadList(payload, 'bomMasterData');
 * // Returns columns for: id, name, value
 *
 * // Using 'parentList' field
 * const payload2 = {
 *   parentList: [
 *     { id: 1, name: 'Parent Item 1' },
 *   ],
 * };
 * const columns2 = generateTableColumnsFromPayloadList(payload2, 'moduleName', 'parentList');
 * ```
 */
export function generateTableColumnsFromPayloadList(
  payloadData: any,
  i18nPrefix: string,
  fieldName: string = 'list',
): TableColumnConfig[] {
  try {
    const parsed =
      typeof payloadData === 'string' ? JSON.parse(payloadData) : payloadData;

    // Extract array field (supports 'list', 'parentList', or any custom field name)
    if (parsed && typeof parsed === 'object' && parsed[fieldName]) {
      const listData = parsed[fieldName];

      if (Array.isArray(listData) && listData.length > 0) {
        // Get all unique keys from all items in the list
        const allFields = new Set<string>();
        listData.forEach((item) => {
          if (item && typeof item === 'object') {
            Object.keys(item).forEach((key) => allFields.add(key));
          }
        });

        // Generate columns for each field that exists in the data
        return [...allFields].map((field) => {
          // Try to get i18n translation, if it returns the same key, use field name directly
          const i18nKey = `${i18nPrefix}.table.${field}`;
          const translatedTitle = $t(i18nKey);
          const title = translatedTitle === i18nKey ? field : translatedTitle;

          return {
            dataIndex: field,
            key: field,
            title,
            ellipsis: true,
            width: 150,
          };
        });
      }
    }

    return [];
  } catch (error) {
    console.error('Error generating table columns from data:', error);
    return [];
  }
}
