<script lang="ts" setup>
import type { VbenFormSchema } from '#/adapter/form';
import type { ModificationRule } from '#/api/modification-rules/types';

import { computed, defineAsyncComponent, markRaw, ref, watch } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import {
  createModificationRuleApi,
  updateModificationRuleApi,
} from '#/api/modification-rules';
import { $t } from '#/locales';

const props = defineProps<Props>();

const emit = defineEmits<{
  success: [];
}>();

// Lazy load JsonEditor component
const JsonEditor = defineAsyncComponent(() =>
  import('#/components/json-editor').then((module) => module.JsonEditor),
);

interface Props {
  endpointOptions: Array<{ label: string; value: string }>;
}

// State for create/edit drawer
const editingRule = ref<ModificationRule | null>(null);
const isEditMode = ref(false);

// Form schema for drawer
const drawerFormSchema = computed<VbenFormSchema[]>(() => [
  {
    component: 'Select',
    fieldName: 'endpoint',
    label: $t('modificationRules.form.endpoint'),
    rules: 'required',
    disabled: isEditMode.value,
    componentProps: {
      options: props.endpointOptions,
      class: 'w-full',
    },
  },
  {
    component: 'Switch',
    fieldName: 'enabled',
    label: $t('modificationRules.form.enabled'),
    componentProps: {
      checkedChildren: $t('common.enabled'),
      unCheckedChildren: $t('common.disabled'),
    },
    defaultValue: true,
  },
  {
    component: markRaw(JsonEditor),
    fieldName: 'rules',
    label: $t('modificationRules.form.rules'),
    rules: 'required',
    formItemClass: 'col-span-12',
    componentProps: {
      showFullscreen: true,
      height: '500px',
    },
  },
]);

// Create form instance for drawer
const [DrawerForm, drawerFormApi] = useVbenForm({
  schema: drawerFormSchema.value,
  showDefaultActions: false,
  wrapperClass: 'grid-cols-12',
  commonConfig: {
    formItemClass: 'col-span-6',
  },
});

// Update schema when isEditMode or endpointOptions change
watch(
  [isEditMode, () => props.endpointOptions],
  () => {
    drawerFormApi.setState({ schema: drawerFormSchema.value });
  },
  { deep: true },
);

const [Drawer, drawerApi] = useVbenModal({
  onCancel() {
    drawerApi.close();
    resetForm();
  },
  onOpenChange(isOpen: boolean) {
    if (!isOpen) {
      resetForm();
    }
  },
  async onConfirm() {
    try {
      const { valid } = await drawerFormApi.validate();
      if (!valid) return;

      const values = (await drawerFormApi.getValues()) as {
        enabled: boolean;
        endpoint: string;
        rules: string;
      };

      // Validate JSON
      let rules;
      try {
        rules =
          typeof values.rules === 'string'
            ? JSON.parse(values.rules)
            : values.rules;
      } catch {
        message.error($t('modificationRules.errors.invalidJson'));
        return;
      }

      if (!rules.modifications || !Array.isArray(rules.modifications)) {
        message.error($t('modificationRules.errors.invalidRules'));
        return;
      }

      if (isEditMode.value && editingRule.value) {
        // Update existing rule
        await updateModificationRuleApi(editingRule.value.endpoint, {
          rules,
          enabled: values.enabled,
        });
        message.success($t('modificationRules.updateSuccess'));
      } else {
        // Create new rule
        if (!values.endpoint) {
          message.error($t('modificationRules.errors.endpointRequired'));
          return;
        }
        await createModificationRuleApi({
          endpoint: values.endpoint,
          rules,
          enabled: values.enabled,
        });
        message.success($t('modificationRules.createSuccess'));
      }

      drawerApi.close();
      resetForm();
      emit('success');
    } catch (error: any) {
      if (error.message?.includes('JSON') || error.message?.includes('parse')) {
        message.error($t('modificationRules.errors.invalidJson'));
      } else {
        message.error(
          error.message || $t('modificationRules.errors.operationFailed'),
        );
      }
    }
  },
});

function resetForm() {
  editingRule.value = null;
  isEditMode.value = false;
  drawerFormApi.resetForm();
}

function openCreateDrawer() {
  isEditMode.value = false;
  editingRule.value = null;
  const defaultRules = JSON.stringify(
    {
      modifications: [
        {
          field: '',
          value: '',
          condition: '',
        },
      ],
    },
    null,
    2,
  );
  drawerFormApi.resetForm();
  drawerFormApi.setValues({
    endpoint: '',
    rules: defaultRules,
    enabled: true,
  });
  drawerApi
    .setState({
      title: $t('modificationRules.create'),
      class: 'w-[800px]',
    })
    .open();
}

function openEditDrawer(rule: ModificationRule) {
  isEditMode.value = true;
  editingRule.value = rule;
  const rulesJson = JSON.stringify(rule.rules, null, 2);
  drawerFormApi.resetForm();
  drawerFormApi.setValues({
    endpoint: rule.endpoint,
    rules: rulesJson,
    enabled: rule.enabled,
  });
  drawerApi
    .setState({
      title: $t('modificationRules.edit'),
      class: 'w-[800px]',
    })
    .open();
}

// Expose methods for parent component
defineExpose({
  openCreateDrawer,
  openEditDrawer,
});
</script>

<template>
  <Drawer :footer="true" class="w-[60%]">
    <DrawerForm />
  </Drawer>
</template>
