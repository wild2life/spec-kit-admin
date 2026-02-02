<script lang="ts" setup>
import type {
  OnActionClickParams,
  VxeTableGridOptions,
} from '#/adapter/vxe-table';
import type { ApiItem } from '#/api';

import { Page, useVbenModal } from '@vben/common-ui';
import { Plus } from '@vben/icons';

import { Button, message } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteApi, getApiListApi } from '#/api';
import { $t } from '#/locales';

import { useColumns } from './data';
import Form from './modules/form.vue';

const [FormDrawer, formDrawerApi] = useVbenModal({
  connectedComponent: Form,
  destroyOnClose: true,
});
function transformToTree(data: Record<string, any[]>) {
  return Object.keys(data).map((grp, i) => {
    return {
      id: `grp-${i}`,
      name: grp,
      created_at: '', // 一级节点不需要时间
      children: data[grp].map((item) => ({
        ...item,
        name: item.path, // 二级节点显示 path 或其他字段
      })),
    };
  });
}

function onActionClick(e: OnActionClickParams<ApiItem>) {
  switch (e.code) {
    case 'delete': {
      const row = e.row;
      const hideLoading = message.loading({
        content: $t('ui.actionMessage.deleting', [row.path]),
        duration: 0,
        key: 'action_process_msg',
      });
      row.id &&
        deleteApi(row.id)
          .then(() => {
            message.success({
              content: $t('ui.actionMessage.deleteSuccess', [row.path]),
              key: 'action_process_msg',
            });
            onRefresh();
          })
          .catch(() => {
            hideLoading();
          });
    }
  }
}
const [Grid, gridApi] = useVbenVxeGrid({
  gridOptions: {
    columns: useColumns(onActionClick),
    // height: 'auto',
    keepSource: true,
    proxyConfig: {
      ajax: {
        query: async () => {
          const res = await getApiListApi();
          return {
            list: transformToTree(res),
          };
        },
      },
    },
    rowConfig: {
      keyField: 'id',
    },
    pagerConfig: {
      enabled: false,
    },
    toolbarConfig: {
      custom: true,
      export: false,
      refresh: true,
      // search: true,
      zoom: true,
    },
    treeConfig: {
      transform: false,
      rowField: 'id',
      childrenField: 'children',
    },
  } as VxeTableGridOptions<ApiItem>,
});

function onRefresh() {
  gridApi.query();
}

function onCreate() {
  formDrawerApi.setData({}).open();
}
</script>
<template>
  <Page auto-content-height>
    <FormDrawer @success="onRefresh" />
    <Grid :table-title="$t('system.api.list')">
      <template #toolbar-tools>
        <Button type="primary" @click="onCreate">
          <Plus class="size-5" />
          {{ $t('system.common.create') }}
        </Button>
      </template>
      <template #action>
        <Button type="link" danger>{{ $t('system.common.delete') }}</Button>
      </template>
    </Grid>
  </Page>
</template>
