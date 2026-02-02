<script lang="ts" setup>
import type { VxeTableGridOptions } from '@vben/plugins/vxe-table';

import type { SystemUserApi } from '#/api';
import type { SystemRoleApi } from '#/api/system/role';

import { computed, ref } from 'vue';

import { useVbenDrawer } from '@vben/common-ui';
import { useVbenVxeGrid } from '@vben/plugins/vxe-table';

import { setUserPermission } from '#/api';
import { getAllRoleList } from '#/api/system/role';
import { $t } from '#/locales';

const emits = defineEmits(['success']);

const userInfo = ref<{ id: number; name: string }>({
  name: '',
  id: 0,
});

const [Grid, gridApi] = useVbenVxeGrid({
  gridOptions: {
    columns: [
      { title: '', type: 'checkbox', width: 100, field: '' },
      {
        field: 'id',
        title: $t('system.role.id'),
        width: 200,
      },
      {
        field: 'name',
        title: $t('system.role.roleName'),
        align: 'left',
      },
    ],
    height: 'auto',
    keepSource: true,
    proxyConfig: {
      ajax: {
        query: async () => {
          const res = await getAllRoleList();
          return {
            list: res,
            total: res.length,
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
      custom: false,
      export: false,
      refresh: false,
      zoom: false,
    },
  } as VxeTableGridOptions<SystemRoleApi.SystemRole>,
});

const [Drawer, drawerApi] = useVbenDrawer({
  async onConfirm() {
    drawerApi.lock();
    const permission = gridApi.grid.getCheckboxRecords().map((it) => it.id);
    setUserPermission(userInfo.value.id, permission)
      .then(() => {
        emits('success');
        drawerApi.close();
      })
      .catch(() => {
        drawerApi.unlock();
      });
  },
  async onOpenChange(isOpen) {
    if (isOpen) {
      const { id, roles, nickname } =
        drawerApi.getData<SystemUserApi.SystemUser>();
      if (id) {
        userInfo.value = {
          id,
          name: nickname,
        };
        gridApi.setGridOptions({
          checkboxConfig: {
            highlight: true,
            labelField: '',
            checkMethod: () => true,
            checkRowKeys: roles.map((it) => it.id),
          },
        });
      }
    }
  },
});

const getDrawerTitle = computed(() => {
  return `${$t('system.user.roleManagement')}-${userInfo.value.name}`;
});
</script>
<template>
  <Drawer :title="getDrawerTitle">
    <Grid />
  </Drawer>
</template>
