/**
 * useAuditLog Composable
 *
 * Shared composable for audit log functionality used by all audit modules.
 * Provides form configuration, grid configuration, and JSON editor functionality
 * with minimal module-specific configuration.
 *
 * **Extension Points for Future Modules:**
 * - To add a new audit module, simply create a view component that uses this composable
 * - Provide the module's endpoint identifier and i18n prefix in the configuration
 * - For modules using `payload.parentList` instead of `payload.list`, set `tableField: 'parentList'`
 * - The composable handles all common functionality automatically
 * - Custom slot renderers can be provided via the `slots` option for module-specific cell rendering
 *
 * @example
 * ```typescript
 * // Basic usage - minimal configuration (uses default 'list' field)
 * const {
 *   formOptions,
 *   gridOptions,
 *   openJsonEditor,
 *   editingJson,
 *   editingField,
 *   dynamicTableColumns,
 *   tableField,
 *   drawerApi,
 *   Drawer,
 * } = useAuditLog({
 *   endpoint: 'supplierBom',
 *   i18nPrefix: 'bomMasterData',
 * });
 *
 * // For modules using 'parentList' instead of 'list'
 * const { ... } = useAuditLog({
 *   endpoint: 'someModule',
 *   i18nPrefix: 'someModule',
 *   tableField: 'parentList', // Use 'parentList' instead of default 'list'
 * });
 *
 * // With custom slot renderers (optional)
 * const { ... } = useAuditLog({
 *   endpoint: 'supplierBom',
 *   i18nPrefix: 'bomMasterData',
 *   slots: {
 *     payload: (record) => h(Button, { onClick: () => handlePayload(record) }, 'Custom'),
 *   },
 * });
 * ```
 */

import type { AuditModuleConfig } from './types';

import type { VbenFormProps } from '#/adapter/form';
import type { VxeTableGridOptions } from '#/adapter/vxe-table';
import type { AuditRecord, ReviewRecord } from '#/api/common';

import { ref } from 'vue';

import { useVbenDrawer } from '@vben/common-ui';

import { message } from 'ant-design-vue';
import dayjs from 'dayjs';

import { getUsersApi, submitReviewApi } from '#/api';
import { getAuditsApi } from '#/api/common/audits';
import { REVIEW_LOG_STATUS_OPTIONS } from '#/api/core/constants';
import { $t } from '#/locales';

import { generateTableColumnsFromPayloadList } from './utils';

/**
 * Composable for audit log functionality
 *
 * Provides form configuration, grid configuration, and JSON editor functionality
 * for audit log pages. All modules share the same structure, only the endpoint
 * and i18n prefix differ.
 *
 * @param config - Module configuration (endpoint, i18n prefix, optional slots)
 * @returns Composable return object with form, grid, and editor functionality
 */
export function useAuditLog(config: AuditModuleConfig) {
  const {
    endpoint,
    i18nPrefix,
    tableField = 'list',
    getAuditsApi: customGetAuditsApi,
    statusOptions = REVIEW_LOG_STATUS_OPTIONS as unknown as Array<{
      label: string;
      value: string;
    }>,
    fieldTitleMap,
  } = config;

  // JSON editor state management
  const editingJson = ref<null | string>(null);
  const editingField = ref<'payload' | 'response' | null>(null);
  const editingRecord = ref<AuditRecord | null>(null);
  const dynamicTableColumns = ref<
    Array<{
      dataIndex: string;
      ellipsis: boolean;
      key: string;
      title: string;
      width: number;
    }>
  >([]);

  // Ref to store refresh callback from grid
  const refreshGridRef = ref<(() => void) | null>(null);

  const [Drawer, drawerApi] = useVbenDrawer({
    onCancel() {
      drawerApi.close();
    },
    onOpenChange(isOpen: boolean) {
      if (!isOpen) {
        editingJson.value = null;
        editingField.value = null;
        editingRecord.value = null;
        dynamicTableColumns.value = [];
      }
    },
    async onConfirm() {
      // Only allow submission when editing payload (not response) and readonly is false
      if (
        !editingRecord.value ||
        editingField.value !== 'payload' ||
        !editingJson.value
      ) {
        return;
      }

      try {
        // Parse JSON string to object
        let payload: Record<string, unknown>;
        try {
          payload = JSON.parse(editingJson.value);
        } catch {
          message.error(
            $t('common.errors.invalidJson') || 'Invalid JSON format',
          );
          return;
        }

        // Validate that payload is an object
        if (
          typeof payload !== 'object' ||
          payload === null ||
          Array.isArray(payload)
        ) {
          message.error(
            $t('common.errors.invalidPayload') || 'Payload must be an object',
          );
          return;
        }

        // Submit the review (convert id to string if needed)
        await submitReviewApi(String(editingRecord.value.id), payload);

        // Show success message
        message.success(
          $t('common.success.submitReview') || 'Review submitted successfully',
        );

        // Close drawer
        drawerApi.close();

        // Refresh grid if refresh callback is provided
        if (refreshGridRef.value) {
          refreshGridRef.value();
        }
      } catch (error: any) {
        // Error message is already handled by request interceptor
        // But we can add additional handling here if needed
        console.error('Failed to submit review:', error);
      }
    },
  });

  /**
   * Open JSON editor drawer for viewing payload or response content
   *
   * Handles parsing of payload/response data and generates dynamic table columns
   * for payload array field (configurable via tableField, default: 'list') when viewing payload field.
   *
   * @param record - The audit record to view
   * @param field - Which field to view ('payload' or 'response')
   */
  function openJsonEditor(record: AuditRecord, field: 'payload' | 'response') {
    editingRecord.value = record;
    editingField.value = field;

    // Handle different data types
    const fieldValue = record[field];
    let parsedValue: any = null;

    if (fieldValue === null || fieldValue === undefined) {
      editingJson.value = '';
      parsedValue = null;
    } else if (typeof fieldValue === 'string') {
      try {
        parsedValue = JSON.parse(fieldValue);
        editingJson.value = JSON.stringify(parsedValue, null, 2);
      } catch {
        // If parsing fails, use the string as-is
        editingJson.value = fieldValue;
        parsedValue = fieldValue;
      }
    } else {
      // If it's an object/array, stringify it
      parsedValue = fieldValue;
      editingJson.value = JSON.stringify(fieldValue, null, 2);
    }

    // Generate dynamic table columns for payload field
    // Supports both 'list' and 'parentList' (or any custom field name via tableField config)
    // Only payload array field is displayed as a table, response is JSON only
    dynamicTableColumns.value =
      field === 'payload' && parsedValue
        ? generateTableColumnsFromPayloadList(
            parsedValue,
            i18nPrefix,
            tableField,
          )
        : [];

    // Get the field name for title (use fieldTitleMap if provided, otherwise use editingField)
    const titleFieldName = editingField.value
      ? fieldTitleMap?.[editingField.value] || editingField.value
      : '';
    drawerApi
      .setState({
        title: titleFieldName
          ? $t(`${i18nPrefix}.table.${titleFieldName}`)
          : '',
        class: 'w-[800px]',
      })
      .open();
  }

  /**
   * Form configuration for search filters
   *
   * All modules use identical form structure:
   * - User filter: ApiSelect component with getUsersApi
   * - Status filter: Select component with REVIEW_LOG_STATUS_OPTIONS (success/failure)
   * - Time range: RangePicker component mapping to created_at_from and created_at_to
   *
   * Form labels use i18n pattern: `{i18nPrefix}.filters.{fieldName}`
   */
  const formOptions: VbenFormProps = {
    collapsed: false,
    fieldMappingTime: [['timeRange', ['created_at_from', 'created_at_to']]],
    schema: [
      {
        component: 'ApiSelect',
        componentProps: {
          allowClear: true,
          api: getUsersApi,
        },
        fieldName: 'user_id',
        label: $t(`${i18nPrefix}.filters.user`),
      },
      {
        component: 'Select',
        componentProps: {
          allowClear: true,
          options: statusOptions,
        },
        fieldName: 'status',
        label: $t(`${i18nPrefix}.filters.status`),
      },
      {
        component: 'RangePicker',
        componentProps: {
          showTime: true,
          format: 'YYYY-MM-DD HH:mm:ss',
        },
        fieldName: 'timeRange',
        label: $t(`${i18nPrefix}.filters.timeRange`),
      },
    ],
    showCollapseButton: true,
    submitOnChange: true,
    submitOnEnter: false,
  };

  /**
   * Grid configuration for audit records table
   *
   * All modules display the same columns:
   * - id, user_id, username (formatted from user object)
   * - status, endpoint
   * - payload, response (with slot support for custom rendering)
   * - created_at, updated_at (formatted as date/time)
   *
   * Column titles use i18n pattern: `{i18nPrefix}.table.{fieldName}`
   * Payload and response columns use slots for "View JSON" buttons
   */
  const gridOptions: VxeTableGridOptions<AuditRecord> = {
    columns: [
      {
        title: $t(`${i18nPrefix}.table.id`),
        field: 'id',
        width: 80,
      },
      {
        title: $t(`${i18nPrefix}.table.userId`),
        field: 'user_id',
        width: 100,
      },
      {
        title: $t(`${i18nPrefix}.table.username`),
        field: 'user',
        formatter: ({ cellValue }) => {
          return cellValue?.username || cellValue?.nickname || '-';
        },
      },
      {
        title: $t(`${i18nPrefix}.table.status`),
        field: 'status',
      },
      {
        title: $t(`${i18nPrefix}.table.endpoint`),
        field: 'endpoint',
      },
      {
        title: $t(`${i18nPrefix}.table.payload`),
        field: 'payload',
        slots: { default: 'payload' },
      },
      {
        title: $t(`${i18nPrefix}.table.response`),
        field: 'response',
        slots: { default: 'response' },
      },
      {
        title: $t(`${i18nPrefix}.table.createdAt`),
        field: 'created_at',
        formatter: 'formatDateTime',
      },
      {
        title: $t(`${i18nPrefix}.table.updatedAt`),
        field: 'updated_at',
        formatter: 'formatDateTime',
      },
    ],
    height: 'auto',
    keepSource: true,
    pagerConfig: {
      pageSize: 10,
    },
    proxyConfig: {
      ajax: {
        /**
         * Query handler for fetching audit records
         *
         * Converts form values to API query parameters and calls the shared getAuditsApi function.
         * Handles pagination, filtering by user, status, and time range.
         * Error handling returns empty result to prevent UI breakage.
         */
        query: async ({ page }, formValues) => {
          try {
            const params: Record<string, unknown> = {
              page: page.currentPage,
              limit: page.pageSize,
            };

            if (formValues.user_id) {
              params.user_id = formValues.user_id;
            }

            if (formValues.status) {
              params.status = formValues.status;
            }

            if (formValues.created_at_from) {
              params.created_at_from = dayjs(formValues.created_at_from).format(
                'YYYY-MM-DD HH:mm:ss',
              );
            }

            if (formValues.created_at_to) {
              params.created_at_to = dayjs(formValues.created_at_to).format(
                'YYYY-MM-DD HH:mm:ss',
              );
            }

            // Use custom API function if provided, otherwise use default getAuditsApi
            const apiFunction = customGetAuditsApi || getAuditsApi;
            const { total, list } = await apiFunction(endpoint, params);

            // Convert ReviewRecord to AuditRecord format if needed
            // ReviewRecord has original_payload/modified_payload, AuditRecord has payload/response
            const convertedList = list.map((record) => {
              // Check if it's a ReviewRecord (has original_payload instead of payload)
              if ('original_payload' in record && !('payload' in record)) {
                const reviewRecord = record as ReviewRecord;
                // Convert ReviewRecord to AuditRecord format
                return {
                  ...reviewRecord,
                  payload: reviewRecord.original_payload,
                  response: reviewRecord.modified_payload || {},
                } as AuditRecord;
              }
              return record as AuditRecord;
            });

            return {
              total,
              list: convertedList,
            };
          } catch (error) {
            console.error('Failed to fetch audits:', error);
            // Return empty result to prevent UI breakage
            return {
              total: 0,
              list: [],
            };
          }
        },
      },
    },
    toolbarConfig: {
      custom: true,
      export: false,
      refresh: true,
      resizable: true,
      search: false,
      zoom: true,
    },
  };

  /**
   * Set refresh callback for grid
   * This allows the composable to refresh the grid after successful submission
   */
  function setRefreshGrid(callback: () => void) {
    refreshGridRef.value = callback;
  }

  /**
   * Return composable API
   *
   * Exposes all necessary state and methods for module views to use:
   * - formOptions: Form configuration for search filters
   * - gridOptions: Table configuration with columns and data fetching
   * - JSON editor state: editingJson, editingField, editingRecord, dynamicTableColumns
   * - tableField: Field name in payload for table view (default: 'list', can be 'parentList' or custom)
   * - openJsonEditor: Function to open drawer for viewing payload/response
   * - drawerApi: Drawer API for programmatic control
   * - Drawer: Drawer component for template usage
   * - setRefreshGrid: Function to set grid refresh callback
   */
  return {
    formOptions,
    gridOptions,
    editingJson,
    editingField,
    editingRecord,
    dynamicTableColumns,
    tableField,
    openJsonEditor,
    drawerApi,
    Drawer,
    setRefreshGrid,
  };
}
