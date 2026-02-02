<script lang="ts" setup>
import { computed, defineAsyncComponent } from 'vue';

import { Page, useVbenDrawer } from '@vben/common-ui';

import { Button } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { getReviewsApi } from '#/api/common/reviews';
import { REVIEW_STATUS_OPTIONS } from '#/api/core/constants';
import SupplierConMmrpForm from '#/components/supplier-con-mmrp-form/index.vue';
import { useAuditLog } from '#/composables/useAuditLog';
import { $t } from '#/locales';
// Lazy load JsonEditor component
const JsonEditor = defineAsyncComponent(() =>
  import('#/components/json-editor').then((module) => module.JsonEditor),
);

// const formRef = ref<InstanceType<typeof SupplierConMmrpForm> | null>(null);
// Use shared composable for review log functionality
// Override API function to use reviews endpoint instead of audits
const {
  formOptions,
  gridOptions,
  openJsonEditor,
  editingJson,
  editingField,
  dynamicTableColumns,
  tableField,
  Drawer,
  setRefreshGrid,
} = useAuditLog({
  endpoint: 'supplierConMmrp',
  i18nPrefix: 'supplierConMmrp',
  // Override API function to use reviews endpoint
  getAuditsApi: (endpoint, params) => getReviewsApi(endpoint, params),
  // Use review status options (approved/pending) instead of audit status options (success/failure)
  statusOptions: REVIEW_STATUS_OPTIONS,
  // Use 'data' instead of default 'list' for this endpoint
  tableField: 'data',
  // Map field names for drawer titles (payload -> originalPayload, response -> modifiedPayload)
  fieldTitleMap: {
    payload: 'originalPayload',
    response: 'modifiedPayload',
  },
});

// Override gridOptions for reviews page
// Reviews API returns original_payload and modified_payload instead of payload and response
const reviewsGridOptions = {
  ...gridOptions,
  columns: [
    ...(gridOptions.columns || []).map((col) => {
      // Replace payload column with original_payload
      if (col.field === 'payload') {
        return {
          ...col,
          field: 'original_payload',
          title: $t('supplierConMmrp.table.originalPayload'),
          slots: { default: 'original_payload' },
        };
      }
      // Replace response column with modified_payload
      if (col.field === 'response') {
        return {
          ...col,
          field: 'modified_payload',
          title: $t('supplierConMmrp.table.modifiedPayload'),
          slots: { default: 'modified_payload' },
        };
      }
      return col;
    }),
    {
      title: $t('supplierConMmrp.table.actions'),
      field: 'actions',
      width: 100,
      fixed: 'right' as const,
      slots: { default: 'actions' },
    },
  ],
};

const [Grid, gridApi] = useVbenVxeGrid({
  formOptions,
  gridOptions: reviewsGridOptions,
});

// Set refresh callback for grid
setRefreshGrid(() => {
  gridApi.query();
});

// Table columns configuration for JsonEditor table view
// Dynamically generated from payload.list data
const tableColumns = computed(() => dynamicTableColumns.value);

const [EditFormDrawer, formDrawerApi] = useVbenDrawer({
  connectedComponent: SupplierConMmrpForm,
});
// Handle edit button click - open form instead of JsonEditor
function handleEdit(record: any) {
  // Disable edit if status is "approved"
  if (record.status === 'approved') {
    return;
  }
  // Set edit mode to true
  formDrawerApi.setData({ originalPayload: record.original_payload }).open();
}

// Handle view original_payload
function handleViewOriginalPayload(record: any) {
  // Set edit mode to false (view only)
  const mappedRecord = {
    ...record,
    payload: record.original_payload,
  };
  openJsonEditor(mappedRecord, 'payload');
}

// Handle view modified_payload
function handleViewModifiedPayload(record: any) {
  // Set edit mode to false (view only)
  const mappedRecord = {
    ...record,
    response: record.modified_payload || {},
  };
  openJsonEditor(mappedRecord, 'response');
}
</script>

<template>
  <Page auto-content-height class="supplier-con-mmrp-reviews">
    <Grid>
      <template #actions="{ row }">
        <Button
          type="link"
          size="small"
          :disabled="row.status === 'approved'"
          @click="handleEdit(row)"
        >
          {{ $t('supplierConMmrp.table.edit') }}
        </Button>
      </template>
      <template #original_payload="{ row }">
        <Button
          type="link"
          size="small"
          @click="handleViewOriginalPayload(row)"
        >
          {{ 'View JSON' }}
        </Button>
      </template>
      <template #modified_payload="{ row }">
        <Button
          type="link"
          size="small"
          @click="handleViewModifiedPayload(row)"
        >
          {{ 'View JSON' }}
        </Button>
      </template>
    </Grid>

    <EditFormDrawer />
    <!-- JsonEditor drawer for viewing -->
    <Drawer content-class="p-0" class="w-[80%]">
      <Suspense>
        <JsonEditor
          v-if="editingField && editingJson !== null"
          :model-value="editingJson"
          :show-fullscreen="true"
          :readonly="true"
          :table-field="editingField === 'payload' ? tableField : ''"
          :table-columns="editingField === 'payload' ? tableColumns : undefined"
        />
        <template #fallback>
          <div class="py-8 text-center"></div>
        </template>
      </Suspense>
    </Drawer>
  </Page>
</template>
