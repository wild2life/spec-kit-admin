<script lang="ts" setup>
import type { DataNode, TreeProps } from 'ant-design-vue/es/tree';

import type { VbenFormSchema } from '#/adapter/form';
import type { SystemRoleApi } from '#/api/system/role';

import { computed, reactive, ref } from 'vue';

import { useVbenDrawer } from '@vben/common-ui';

import { Spin, Tree } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { getMenuList } from '#/api/system/menu';
import { createRole, getRoleDetail, updateRole } from '#/api/system/role';
import { $t } from '#/locales';

const emits = defineEmits(['success']);

const formData = reactive<SystemRoleApi.SystemRole>({
  id: 0,
  name: '',
  permissions: [],
});

const schema = computed<VbenFormSchema[]>(() => {
  return formData.id
    ? [
        {
          component: 'Input',
          fieldName: 'name',
          label: $t('system.role.roleName'),
          rules: 'required',
          disabled: true,
        },
        {
          component: 'Input',
          fieldName: 'permissions',
          formItemClass: 'items-start',
          label: $t('system.role.setPermissions'),
          modelPropName: 'modelValue',
        },
      ]
    : [
        {
          component: 'Input',
          fieldName: 'name',
          label: $t('system.role.roleName'),
          rules: 'required',
        },
      ];
});
const [Form, formApi] = useVbenForm({
  schema,
  showDefaultActions: false,
});

const menuTree = ref<DataNode[]>([]);
const loadingPermissions = ref(false);

const [Drawer, drawerApi] = useVbenDrawer({
  async onConfirm() {
    const { valid } = await formApi.validate();
    if (!valid) return;
    const values = await formApi.getValues();
    const permissionIds = checkedKeys.value.map(Number);
    drawerApi.lock();
    (formData.id ? updateRole(formData.id, permissionIds) : createRole(values))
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
      const { id } = drawerApi.getData<SystemRoleApi.SystemRole>();
      formApi.resetForm();
      if (id) {
        formData.id = id;
        await loadPermissions();
        const { permissions, name } = await getRoleDetail(id);
        formApi.setValues({
          name,
        });
        checkedKeys.value = Object.values(permissions)
          .flat()
          .map((item) => item.v5);
      }
    }
  },
});

async function loadPermissions() {
  loadingPermissions.value = true;
  try {
    const res = await getMenuList();
    menuTree.value = Object.entries(res).map(([group, apis]) => ({
      key: group,
      label: group,
      children: apis.map((api) => ({
        key: api.id.toString(),
        label: `${api.method} ${api.path}`,
        isLeaf: true,
      })),
    }));
    expandedKeys.value = Object.keys(res);
  } finally {
    loadingPermissions.value = false;
  }
}

const getDrawerTitle = computed(() => {
  return formData.id
    ? $t('system.role.authorizationMenu')
    : $t('system.common.operation.create');
});

// 设置初始选中项
const checkedKeys = ref<string[]>([]);
const expandedKeys = ref<string[]>([]);
const onCheck: TreeProps['onCheck'] = (checkedKeysValue, info) => {
  const leafKeySet = new Set<string>();

  const collectLeafKeys = (nodes: any[]) => {
    for (const node of nodes) {
      if (node.children) {
        collectLeafKeys(node.children);
      } else {
        leafKeySet.add(node.key);
      }
    }
  };

  collectLeafKeys(info.checkedNodes);

  // 更新已勾选的 key
  checkedKeys.value = [...leafKeySet];
};

const onExpand: TreeProps['onExpand'] = (expandedKeysParam) => {
  expandedKeys.value = expandedKeysParam.map(String);
};
</script>
<template>
  <Drawer :title="getDrawerTitle">
    <Form>
      <template #permissions="">
        <Spin :spinning="loadingPermissions">
          <Tree
            checkable
            :tree-data="menuTree"
            :expanded-keys="expandedKeys"
            :field-names="{ title: 'label', key: 'key', children: 'children' }"
            @check="onCheck"
            :checked-keys="checkedKeys"
            @expand="onExpand"
          />
        </Spin>
      </template>
    </Form>
  </Drawer>
</template>
