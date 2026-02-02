<script lang="ts" setup>
import type { VbenFormSchema } from '#/adapter/form';
import type { ApiItem } from '#/api';

import { computed } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { useVbenForm } from '#/adapter/form';
import { createApi } from '#/api';
import { $t } from '#/locales';

const emits = defineEmits(['success']);

// const formData = reactive<ApiItem>({
//   grp: '',
//   permission: 'read',
//   method: 'get',
//   path: '/api/v1/',
// });

const schema = computed<VbenFormSchema[]>(() => {
  return [
    {
      component: 'Input',
      fieldName: 'grp',
      label: $t('system.api.grp'),
      rules: 'required',
    },
    {
      component: 'Input',
      fieldName: 'path',
      label: $t('system.api.path'),
      defaultValue: '/api/v1/',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      fieldName: 'method',
      label: $t('system.api.method'),
      rules: 'required',
      defaultValue: 'GET',
      componentProps: {
        options: ['GET', 'POST', 'DELETE', 'PATCH', 'PUT'],
      },
    },
    {
      component: 'Input',
      fieldName: 'permission',
      label: $t('system.api.permission'),
      rules: 'required',
      defaultValue: 'read',
      // componentProps: {
      //   options: ['read', 'create', 'edit', 'delete'],
      // },
    },
  ];
});
const [Form, formApi] = useVbenForm({
  schema: schema.value,
  showDefaultActions: false,
});

const [Drawer, drawerApi] = useVbenModal({
  async onConfirm() {
    const { valid } = await formApi.validate();
    if (!valid) return;
    const values = (await formApi.getValues()) as ApiItem;
    createApi(values)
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
      formApi.resetForm();
    }
  },
});
</script>
<template>
  <Drawer :title="$t('system.common.create')">
    <Form />
  </Drawer>
</template>
