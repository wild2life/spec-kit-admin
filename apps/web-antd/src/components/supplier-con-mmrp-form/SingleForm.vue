<script setup lang="ts">
/**
 * Single Form Component for SupplierConMmrp
 * Renders a single form instance with collapsible sections
 */

import type { SupplierConMmrpFormData } from './types';

import type { VbenFormSchema } from '#/adapter/form';

import { computed, reactive, watch, watchEffect } from 'vue';

import { useVbenForm } from '#/adapter/form';
import { $t } from '#/locales';

defineOptions({ name: 'SupplierConMmrpSingleForm' });

const props = withDefaults(defineProps<Props>(), {
  modelValue: undefined,
  readonly: false,
  formIndex: 0,
});

const emit = defineEmits<{
  'update:modelValue': [value: SupplierConMmrpFormData];
}>();

interface Props {
  modelValue?: SupplierConMmrpFormData;
  readonly?: boolean;
  formIndex?: number;
}

// Combined form schema - all fields in one form
const formSchema = computed<VbenFormSchema[]>(() => [
  // Basic Information fields
  {
    component: 'Input',
    fieldName: 'supplierCode',
    label: $t('supplierConMmrp.table.supplierCode'),
    rules: 'required',
    componentProps: {
      placeholder: $t('supplierConMmrp.table.supplierCode'),
      disabled: props.readonly,
      class: 'w-full',
    },
  },
  {
    component: 'Input',
    fieldName: 'releaseEdition',
    label: $t('supplierConMmrp.table.releaseEdition'),
    rules: 'required',
    componentProps: {
      placeholder: $t('supplierConMmrp.table.releaseEdition'),
      disabled: props.readonly,
    },
  },
  {
    component: 'Input',
    fieldName: 'materialCode',
    label: $t('supplierConMmrp.table.materialCode'),
    rules: 'required',
    componentProps: {
      placeholder: $t('supplierConMmrp.table.materialCode'),
      disabled: props.readonly,
    },
  },
  {
    component: 'Input',
    fieldName: 'plantId',
    label: $t('supplierConMmrp.table.plantId'),
    rules: 'required',
    componentProps: {
      placeholder: $t('supplierConMmrp.table.plantId'),
      disabled: props.readonly,
    },
  },
  // Feedback & Risk fields
  {
    component: 'Select',
    fieldName: 'feedbackResults',
    label: $t('supplierConMmrp.table.feedbackResults'),
    rules: 'required',
    componentProps: {
      options: [
        { label: '无异常', value: '0' },
        { label: '异常', value: '1' },
      ],
      disabled: props.readonly,
      class: 'w-full',
    },
  },
  {
    component: 'Select',
    fieldName: 'ventureType',
    label: $t('supplierConMmrp.table.ventureType'),
    dependencies: {
      required: (values) => {
        return values.feedbackResults === '1';
      },
      triggerFields: ['feedbackResults'],
    },
    componentProps: {
      options: [
        { label: '生产节拍不足', value: '1' },
        { label: '人员不足', value: '2' },
        { label: '原材料不足', value: '3' },
        { label: '设备异常', value: '4' },
        { label: '其他', value: '5' },
      ],
      allowClear: true,
      disabled: props.readonly,
      class: 'w-full',
    },
  },
  {
    component: 'Textarea',
    fieldName: 'ventureSpecific',
    label: $t('supplierConMmrp.table.ventureSpecific'),
    dependencies: {
      required: (values) => {
        return values.feedbackResults === '1';
      },
      triggerFields: ['feedbackResults'],
    },
    componentProps: {
      placeholder: $t('supplierConMmrp.table.ventureSpecific'),
      rows: 3,
      maxlength: 500,
      showCount: true,
      disabled: props.readonly,
      class: 'w-full',
    },
  },
  {
    component: 'Textarea',
    fieldName: 'measures',
    label: $t('supplierConMmrp.table.measures'),
    componentProps: {
      placeholder: $t('supplierConMmrp.table.measures'),
      rows: 3,
      maxlength: 500,
      showCount: true,
      disabled: props.readonly,
    },
    dependencies: {
      required: (values) => {
        return values.feedbackResults === '1';
      },
      triggerFields: ['feedbackResults'],
    },
  },
  // Time & Quantities fields
  {
    component: 'DatePicker',
    fieldName: 'startMonth',
    label: $t('supplierConMmrp.table.startMonth'),
    rules: 'required',
    componentProps: {
      picker: 'month',
      format: 'YYYY-MM',
      placeholder: 'YYYY-MM',
      disabled: props.readonly,
      class: 'w-full',
    },
  },
  // Quantity fields (quantityMeet1-12)
  ...Array.from({ length: 12 }, (_, i) => ({
    component: 'InputNumber',
    fieldName: `quantityMeet${i + 1}`,
    label: $t(`supplierConMmrp.table.quantityMeet${i + 1}`),
    rules: 'required',
    componentProps: {
      min: 0,
      precision: 0,
      disabled: props.readonly,
    },
  })),
]);

// Create single form instance
const [Form, formApi] = useVbenForm(
  reactive({
    schema: computed(() => formSchema.value),
    showDefaultActions: false,
    wrapperClass: 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3',
    commonConfig: {
      formItemClass: 'col-span-1',
    },
  }),
);

// Watch for form value changes and emit
watchEffect(async () => {
  const values = await formApi.getValues();
  emit('update:modelValue', values as SupplierConMmrpFormData);
});

// Initialize form with modelValue
watch(
  () => props.modelValue,
  (newValue) => {
    if (newValue) {
      formApi.setValues(newValue);
    }
  },
  { immediate: true },
);

// Get form values
async function getFormValues(): Promise<SupplierConMmrpFormData> {
  const values = await formApi.getValues();
  return values as SupplierConMmrpFormData;
}

// Validate form
async function validate(): Promise<{ valid: boolean }> {
  return await formApi.validate();
}

// Expose form API methods
defineExpose({
  validate,
  getValues: getFormValues,
  setValues: formApi.setValues,
  reset: () => {
    formApi.resetForm();
  },
});
</script>

<template>
  <div class="single-form">
    <Form />
  </div>
</template>
