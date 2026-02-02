<script lang="ts" setup>
import type {
  OnActionClickParams,
  VxeTableGridOptions,
} from '#/adapter/vxe-table';
import type { SystemRoleApi, SystemUserApi } from '#/api';

import { computed, reactive, ref } from 'vue';

import { globalShareState, useVbenDrawer } from '@vben/common-ui';
import { Plus } from '@vben/icons';

import { Button, message } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import {
  getUserInfo,
  getUserList,
  getUsersApi,
  setUserPermission,
} from '#/api';
import { $t } from '#/locales';

import { useUserColumns as useColumns } from '../data';

const formData = reactive<SystemUserApi.SystemUser>({
  id: 0,
  name: '',
  roles: [],
});
const username = ref();
const components = globalShareState.getComponents();
const ApiSelect = components.ApiSelect;

const [Drawer, drawerApi] = useVbenDrawer({
  showConfirmButton: false,
  async onOpenChange(isOpen) {
    if (isOpen) {
      const { id, name } = drawerApi.getData<SystemRoleApi.SystemRole>();
      formData.name = name;
      formData.id = id;
    }
  },
});

const [Grid, gridApi] = useVbenVxeGrid({
  formOptions: {
    schema: [
      {
        component: 'Input',
        fieldName: 'nickname',
        label: $t('system.user.nickname'),
      },
    ],
    showCollapseButton: false,
  },
  gridOptions: {
    columns: useColumns(onActionClick),
    height: 'auto',
    keepSource: true,
    proxyConfig: {
      ajax: {
        query: async ({ page }, formValues) => {
          return await getUserList({
            page: page.currentPage,
            limit: page.pageSize,
            role_id: formData.id,
            ...formValues,
          });
        },
      },
    },
    rowConfig: {
      keyField: 'id',
    },
    toolbarConfig: {
      custom: true,
      export: false,
      refresh: true,
      zoom: true,
    },
  } as VxeTableGridOptions<SystemUserApi.SystemUser>,
});

function onActionClick(e: OnActionClickParams<SystemUserApi.SystemUser>) {
  switch (e.code) {
    case 'remove': {
      onDelete(e.row);
      break;
    }
  }
}

async function onDelete(row: SystemUserApi.SystemUser) {
  const hideLoading = message.loading({
    content: $t('system.common.actionMessage.removing', [row.name]),
    duration: 0,
    key: 'action_process_msg',
  });
  const userinfo = await getUserInfo(row.id);
  const permissions = userinfo.roles.map((it) => it.id);
  await setUserPermission(
    row.id,
    permissions.filter((it) => it !== formData.id),
  );
  message.success({
    content: $t('system.common.actionMessage.removeSuccess', [row.name]),
    key: 'action_process_msg',
  });
  onRefresh();
  hideLoading();
}

function onRefresh() {
  gridApi.query();
}

async function onCreate() {
  const userinfo = await getUserInfo(username.value);
  const permissions = userinfo.roles.map((it) => it.id);
  await setUserPermission(username.value, [...permissions, formData.id]);
  onRefresh();
}

const getDrawerTitle = computed(() => {
  return `${$t('system.role.userManagement')} - ${formData.name}`;
});
</script>
<template>
  <Drawer class="w-[50%]" :title="getDrawerTitle">
    <Grid :table-title="$t('system.user.list')">
      <template #table-title>
        <ApiSelect
          allow-clear
          style="width: 250px"
          :api="getUsersApi"
          v-model="username"
          option-filter-prop="label"
          show-search
        />
        <Button type="primary" @click="onCreate" class="ml-3">
          <Plus class="size-5" />
          {{ $t('system.common.operation.add', [$t('system.user.name')]) }}
        </Button>
      </template>
      <template #toolbar-tools> </template>
    </Grid>
  </Drawer>
</template>
