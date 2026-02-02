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
  // @ts-expect-error - drawerApi is exposed for potential future programmatic control
  drawerApi,
  Drawer,
} = useAuditLog({
  endpoint: 'supplierProProcess',
  i18nPrefix: 'processRoute',
  tableField: 'parentList', // This module uses 'parentList' instead of 'list'
});

const [Grid] = useVbenVxeGrid({
  formOptions,
  gridOptions,
});

// Table columns configuration for JsonEditor table view
// Dynamically generated from payload.parentList data (this module uses parentList)
const tableColumns = computed(() => dynamicTableColumns.value);
</script>

<template>
  <Page auto-content-height class="process-route-audits">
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

    <Drawer :footer="false" content-class="p-0" class="w-[80%]">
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
