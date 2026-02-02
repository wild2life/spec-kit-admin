<script lang="ts" setup>
import { computed, defineAsyncComponent } from 'vue';

import { Page } from '@vben/common-ui';

import { Button } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { useAuditLog } from '#/composables/useAuditLog';

// Lazy load JsonEditor component
const JsonEditor = defineAsyncComponent(() =>
  import('#/components/json-editor').then((module) => module.JsonEditor),
);

// Use shared composable for audit log functionality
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
});

const [Grid, gridApi] = useVbenVxeGrid({
  formOptions,
  gridOptions,
});

// Set refresh callback for grid
setRefreshGrid(() => {
  gridApi.query();
});

// Table columns configuration for JsonEditor table view
// Dynamically generated from payload.list data
const tableColumns = computed(() => dynamicTableColumns.value);
</script>

<template>
  <Page auto-content-height class="supplier-con-mmrp-audits">
    <Grid>
      <template #payload="{ row }">
        <Button
          type="link"
          size="small"
          @click="openJsonEditor(row, 'payload')"
        >
          {{ 'View JSON' }}
        </Button>
      </template>
      <template #response="{ row }">
        <Button
          type="link"
          size="small"
          @click="openJsonEditor(row, 'response')"
        >
          {{ 'View JSON' }}
        </Button>
      </template>
    </Grid>

    <Drawer content-class="p-0" class="w-[80%]" :footer="false">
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
