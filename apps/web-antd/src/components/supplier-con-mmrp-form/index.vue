<script setup lang="ts">
/**
 * SupplierConMmrp Form Component
 *
 * A form component for editing supplierConMmrp review data with multiple collapsible forms.
 * Features:
 * - Multiple forms based on data array length
 * - Each form has collapsible sections for better organization
 * - Conditional field visibility based on feedbackResults
 * - Zod validation with conditional rules
 * - Pre-population from existing data
 *
 * @component SupplierConMmrpForm
 */

import type {
  OriginalPayloadDataItem,
  SupplierConMmrpFormData,
  SupplierConMmrpSubmitPayload,
} from './types';

import { ref } from 'vue';

import { useVbenDrawer } from '@vben/common-ui';
import { $t } from '@vben/locales';

import { Collapse, CollapsePanel, message } from 'ant-design-vue';
import dayjs from 'dayjs';

import { submitSupplierConMmrpApi } from '#/api/supplier-con-mmrp/submit';

import SingleForm from './SingleForm.vue';
import { mapOriginalPayloadToFormData } from './utils';

defineOptions({ name: 'SupplierConMmrpForm' });

const [Drawer, formDrawerApi] = useVbenDrawer({
  onConfirm: handleSubmit,
  onOpenChange: (isOpen) => {
    if (isOpen) {
      // Initialize form data when drawer opens
      const data = formDrawerApi.getData<{
        originalPayload?: null | {
          data?: OriginalPayloadDataItem[];
        };
      }>();
      if (data?.originalPayload) {
        initializeFormData(data.originalPayload);
      } else {
        // If no data, create one default empty form
        formDataArray.value = [mapOriginalPayloadToFormData({ data: [{}] })];
      }
    }
  },
});

// Form data array - one form per data item
const formDataArray = ref<SupplierConMmrpFormData[]>([]);

// Form refs for each form instance
const formRefs = ref<InstanceType<typeof SingleForm>[]>([]);

// Initialize form data array from original payload
function initializeFormData(originalPayload: {
  data?: OriginalPayloadDataItem[];
}) {
  const dataArray =
    originalPayload?.data && originalPayload.data.length > 0
      ? originalPayload.data
      : [{} as OriginalPayloadDataItem];

  formDataArray.value = dataArray.map((item) =>
    mapOriginalPayloadToFormData({ data: [item] }),
  );
}

// Handle form data update for a specific index
function handleFormUpdate(index: number, value: SupplierConMmrpFormData) {
  formDataArray.value[index] = value;
}

// Validate all forms
async function validate(): Promise<{ valid: boolean }> {
  // Validate all forms
  const validationResults = await Promise.all(
    formRefs.value.map((formRef) => formRef?.validate()),
  );

  const allValid = validationResults.every((result) => result?.valid);

  if (!allValid) {
    return { valid: false };
  }

  return { valid: true };
}

// Handle form submission
async function handleSubmit() {
  const validationResult = await validate();
  if (!validationResult.valid) {
    message.error($t('supplierConMmrp.form.validationError'));
    return;
  }

  // Get values from all forms
  const allFormValues = await Promise.all(
    formRefs.value.map((formRef) => formRef?.getValues()),
  );
  // Transform to API payload format
  const payload: SupplierConMmrpSubmitPayload = {
    data: allFormValues
      .filter((v): v is SupplierConMmrpFormData => !!v)
      .map((formData) => {
        // Convert startMonth to string format if it's a dayjs object
        const startMonth =
          typeof formData.startMonth === 'string'
            ? formData.startMonth
            : dayjs(formData.startMonth).format('YYYY-MM');

        const payloadItem: SupplierConMmrpSubmitPayload['data'][0] = {
          supplierCode: formData.supplierCode,
          releaseEdition: formData.releaseEdition,
          materialCode: formData.materialCode,
          plantId: formData.plantId,
          feedbackResults: formData.feedbackResults,
          ventureType: formData.ventureType,
          ventureSpecific: formData.ventureSpecific,
          measures: formData.measures,
          startMonth,
          quantityMeet1: Number(formData.quantityMeet1),
          quantityMeet2: Number(formData.quantityMeet2),
          quantityMeet3: Number(formData.quantityMeet3),
          quantityMeet4: Number(formData.quantityMeet4),
          quantityMeet5: Number(formData.quantityMeet5),
          quantityMeet6: Number(formData.quantityMeet6),
          quantityMeet7: Number(formData.quantityMeet7),
          quantityMeet8: Number(formData.quantityMeet8),
          quantityMeet9: Number(formData.quantityMeet9),
          quantityMeet10: Number(formData.quantityMeet10),
          quantityMeet11: Number(formData.quantityMeet11),
          quantityMeet12: Number(formData.quantityMeet12),
        };

        return payloadItem;
      }),
  };

  // Submit to API
  await submitSupplierConMmrpApi(payload);

  // Show success message
  message.success(
    $t('supplierConMmrp.submitSuccess') || 'Review submitted successfully',
  );

  // Close drawer
  formDrawerApi.close();
}
</script>

<template>
  <Drawer class="w-[80%]" :title="$t('supplierConMmrp.table.edit')">
    <Collapse :default-active-key="formDataArray.map((_, i) => `form-${i}`)">
      <CollapsePanel
        v-for="(_formData, index) in formDataArray"
        :key="`form-${index}`"
        :header="`表单 ${index + 1}`"
      >
        <SingleForm
          :ref="
            (el) => {
              if (el) {
                formRefs[index] = el as InstanceType<typeof SingleForm>;
              }
            }
          "
          v-model="formDataArray[index]"
          :form-index="index"
          @update:model-value="(value) => handleFormUpdate(index, value)"
        />
      </CollapsePanel>
    </Collapse>
  </Drawer>
</template>
