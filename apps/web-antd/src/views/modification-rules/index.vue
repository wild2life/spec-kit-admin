<script lang="ts" setup>
import type { VbenFormProps } from '#/adapter/form';
import type { VxeTableGridOptions } from '#/adapter/vxe-table';
import type { ModificationRule } from '#/api/modification-rules/types';

import { computed, onMounted, ref } from 'vue';

import { useAccess } from '@vben/access';
import { Page } from '@vben/common-ui';
import { Plus } from '@vben/icons';

import { Button, message, Modal } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import {
  deleteModificationRuleApi,
  getEndpointEnumsApi,
  getModificationRulesApi,
} from '#/api/modification-rules';
import { $t } from '#/locales';

import ModificationRuleDrawer from './ModificationRuleDrawer.vue';

// Role-based access control
const { hasAccessByRoles } = useAccess();
const isSystemAdmin = computed(() =>
  hasAccessByRoles(['sys_administrator', 'super_administrator']),
);

// Endpoint options from API
const endpointOptions = ref<Array<{ label: string; value: string }>>([]);

// Reference to drawer component
const drawerRef = ref<InstanceType<typeof ModificationRuleDrawer> | null>(null);

function handleDelete(rule: ModificationRule) {
  Modal.confirm({
    title: $t('modificationRules.deleteConfirm'),
    content: $t('modificationRules.deleteConfirmMessage', [rule.endpoint]),
    onOk: async () => {
      try {
        await deleteModificationRuleApi(rule.endpoint);
        message.success($t('modificationRules.deleteSuccess'));
        gridApi.query();
      } catch (error: any) {
        message.error(
          error.message || $t('modificationRules.errors.deleteFailed'),
        );
      }
    },
  });
}

function onCreate() {
  if (!isSystemAdmin.value) {
    message.warning($t('modificationRules.errors.accessDenied'));
    return;
  }
  drawerRef.value?.openCreateDrawer();
}

function onEdit(rule: ModificationRule) {
  drawerRef.value?.openEditDrawer(rule);
}

function handleDrawerSuccess() {
  gridApi.query();
}

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: [
    {
      component: 'Select',
      componentProps: {
        allowClear: true,
        options: endpointOptions,
      },
      fieldName: 'endpoint',
      label: $t('modificationRules.filters.endpoint'),
    },
    {
      component: 'Select',
      componentProps: {
        allowClear: true,
        options: [
          { label: $t('common.enabled'), value: true },
          { label: $t('common.disabled'), value: false },
        ],
      },
      fieldName: 'enabled',
      label: $t('modificationRules.filters.enabled'),
    },
  ],
  showCollapseButton: true,
  submitOnChange: true,
  submitOnEnter: false,
};

const gridOptions: VxeTableGridOptions<ModificationRule> = {
  columns: [
    {
      title: $t('modificationRules.table.id'),
      field: 'id',
    },
    {
      title: $t('modificationRules.table.endpoint'),
      field: 'endpoint',
    },
    {
      title: $t('modificationRules.table.description'),
      field: 'description',
      formatter: ({ row }: { row: ModificationRule }) => {
        return (
          endpointOptions.value.find((item) => item.value === row.endpoint)
            ?.label || ''
        );
      },
    },
    {
      title: $t('modificationRules.table.enabled'),
      field: 'enabled',
      width: 100,
      formatter: ({ cellValue }) => {
        return cellValue ? $t('common.enabled') : $t('common.disabled');
      },
    },
    {
      title: $t('modificationRules.table.createdAt'),
      field: 'created_at',
      formatter: 'formatDateTime',
    },
    {
      title: $t('modificationRules.table.updatedAt'),
      field: 'updated_at',
      formatter: 'formatDateTime',
    },
    {
      title: $t('modificationRules.table.actions'),
      field: 'actions',
      width: 150,
      slots: { default: 'actions' },
    },
  ],
  height: 'auto',
  keepSource: true,
  pagerConfig: {
    pageSize: 10,
  },
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        try {
          const params: Record<string, unknown> = {
            page: page.currentPage,
            limit: page.pageSize,
          };

          if (formValues.endpoint) {
            params.endpoint = formValues.endpoint;
          }

          if (formValues.enabled !== undefined) {
            params.enabled = formValues.enabled;
          }

          return await getModificationRulesApi(params);
        } catch (error) {
          console.error('Failed to fetch rules:', error);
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

const [Grid, gridApi] = useVbenVxeGrid({
  formOptions,
  gridOptions,
});

// Load endpoint options from API
async function loadEndpointOptions() {
  const enums = await getEndpointEnumsApi();
  endpointOptions.value = enums.map((item) => ({
    label: item.description,
    value: item.endpoint,
  }));
}

// Load endpoint options on mount
onMounted(() => {
  loadEndpointOptions();
});
</script>

<template>
  <Page auto-content-height class="modification-rules">
    <Grid>
      <template #toolbar-tools>
        <Button v-if="isSystemAdmin" type="primary" @click="onCreate">
          <Plus class="size-5" />
          {{ $t('modificationRules.create') }}
        </Button>
      </template>
      <template #actions="{ row }">
        <Button
          v-if="isSystemAdmin"
          type="link"
          size="small"
          @click="onEdit(row)"
        >
          {{ $t('common.edit') }}
        </Button>
        <Button
          v-if="isSystemAdmin"
          type="link"
          size="small"
          danger
          @click="handleDelete(row)"
        >
          {{ $t('common.delete') }}
        </Button>
      </template>
    </Grid>

    <ModificationRuleDrawer
      ref="drawerRef"
      :endpoint-options="endpointOptions"
      @success="handleDrawerSuccess"
    />
  </Page>
</template>
