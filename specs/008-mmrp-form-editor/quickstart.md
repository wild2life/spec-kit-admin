# Quickstart Guide: Form-Based Editor for SupplierConMmrp Module

**Feature**: 008-mmrp-form-editor  
**Date**: 2025-01-24

## Overview

This guide provides step-by-step instructions for implementing the form-based editor for the supplierConMmrp module. The implementation replaces the JSON editor with a structured form interface for editing review records.

## Prerequisites

- Understanding of Vue 3 Composition API with `<script setup>`
- Familiarity with VbenForm and Zod validation
- Knowledge of ant-design-vue components
- Access to the codebase at `apps/web-antd/src/`

## Implementation Steps

### Step 1: Create Form Component Structure

Create the form component directory and files:

```bash
mkdir -p apps/web-antd/src/components/supplier-con-mmrp-form
cd apps/web-antd/src/components/supplier-con-mmrp-form
```

Create the following files:

- `index.vue` - Main form component
- `types.ts` - TypeScript type definitions
- `validation.ts` - Zod validation schema

### Step 2: Define TypeScript Types

In `types.ts`, define the form data interface:

```typescript
export interface SupplierConMmrpFormData {
  supplierCode: string;
  releaseEdition: string;
  materialCode: string;
  plantId: string;
  feedbackResults: '0' | '1';
  ventureType?: string;
  ventureSpecific?: string;
  measures?: string;
  startMonth: string;
  quantityMeet1: number;
  quantityMeet2: number;
  quantityMeet3: number;
  quantityMeet4: number;
  quantityMeet5: number;
  quantityMeet6: number;
  quantityMeet7: number;
  quantityMeet8: number;
  quantityMeet9: number;
  quantityMeet10: number;
  quantityMeet11: number;
  quantityMeet12: number;
}

export interface SupplierConMmrpSubmitPayload {
  data: Array<
    Omit<
      SupplierConMmrpFormData,
      'ventureType' | 'ventureSpecific' | 'measures'
    > & {
      ventureType?: string;
      ventureSpecific?: string;
      measures?: string;
    }
  >;
}
```

### Step 3: Create Zod Validation Schema

In `validation.ts`, create the validation schema:

```typescript
import { z } from 'zod';
import type { SupplierConMmrpFormData } from './types';

const baseSchema = z.object({
  supplierCode: z.string().min(1, 'Supplier code is required'),
  releaseEdition: z.string().min(1, 'Release edition is required'),
  materialCode: z.string().min(1, 'Material code is required'),
  plantId: z.string().min(1, 'Plant ID is required'),
  feedbackResults: z.enum(['0', '1'], {
    required_error: 'Feedback results is required',
  }),
  ventureType: z.string().optional(),
  ventureSpecific: z.string().optional(),
  measures: z.string().optional(),
  startMonth: z
    .string()
    .regex(/^\d{4}-\d{2}$/, 'Start month must be in yyyy-MM format'),
  quantityMeet1: z.number().min(0),
  quantityMeet2: z.number().min(0),
  quantityMeet3: z.number().min(0),
  quantityMeet4: z.number().min(0),
  quantityMeet5: z.number().min(0),
  quantityMeet6: z.number().min(0),
  quantityMeet7: z.number().min(0),
  quantityMeet8: z.number().min(0),
  quantityMeet9: z.number().min(0),
  quantityMeet10: z.number().min(0),
  quantityMeet11: z.number().min(0),
  quantityMeet12: z.number().min(0),
});

export const formSchema = baseSchema.refine(
  (data) => {
    if (data.feedbackResults === '1') {
      return (
        data.ventureType &&
        data.ventureSpecific &&
        data.measures &&
        ['生产节拍不足', '人员不足', '原材料不足', '设备异常', '其他'].includes(
          data.ventureType,
        )
      );
    }
    return true;
  },
  {
    message:
      'Venture type, venture specific, and measures are required when feedback results is "1"',
  },
);

export type FormSchemaType = z.infer<typeof formSchema>;
```

### Step 4: Create Form Component

In `index.vue`, create the form component using VbenForm:

```vue
<script setup lang="ts">
import { computed, watch } from 'vue';
import { Collapse, CollapsePanel } from 'ant-design-vue';
import { useVbenForm } from '@vben/common-ui';
import type { SupplierConMmrpFormData } from './types';
import { formSchema } from './validation';

interface Props {
  modelValue?: SupplierConMmrpFormData;
  readonly?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: undefined,
  readonly: false,
});

const emit = defineEmits<{
  'update:modelValue': [value: SupplierConMmrpFormData];
  submit: [value: SupplierConMmrpFormData];
}>();

// Form schema configuration
const formSchemaConfig = computed(() => [
  // Basic Information Section
  {
    component: 'Input',
    fieldName: 'supplierCode',
    label: 'Supplier Code',
    rules: 'required',
  },
  {
    component: 'Input',
    fieldName: 'releaseEdition',
    label: 'Release Edition',
    rules: 'required',
  },
  {
    component: 'Input',
    fieldName: 'materialCode',
    label: 'Material Code',
    rules: 'required',
  },
  {
    component: 'Input',
    fieldName: 'plantId',
    label: 'Plant ID',
    rules: 'required',
  },
  // Feedback & Risk Section
  {
    component: 'Select',
    fieldName: 'feedbackResults',
    label: 'Feedback Results',
    componentProps: {
      options: [
        { label: 'No Exception (0)', value: '0' },
        { label: 'Exception (1)', value: '1' },
      ],
    },
    rules: 'required',
  },
  // Conditional fields shown/hidden based on feedbackResults
  {
    component: 'Select',
    fieldName: 'ventureType',
    label: 'Venture Type',
    componentProps: {
      options: [
        { label: '生产节拍不足', value: '生产节拍不足' },
        { label: '人员不足', value: '人员不足' },
        { label: '原材料不足', value: '原材料不足' },
        { label: '设备异常', value: '设备异常' },
        { label: '其他', value: '其他' },
      ],
    },
    rules: 'required',
    dependencies: [
      {
        field: 'feedbackResults',
        condition: (value: string) => value === '1',
      },
    ],
  },
  {
    component: 'Input.TextArea',
    fieldName: 'ventureSpecific',
    label: 'Venture Specific',
    rules: 'required',
    dependencies: [
      {
        field: 'feedbackResults',
        condition: (value: string) => value === '1',
      },
    ],
  },
  {
    component: 'Input.TextArea',
    fieldName: 'measures',
    label: 'Measures',
    rules: 'required',
    dependencies: [
      {
        field: 'feedbackResults',
        condition: (value: string) => value === '1',
      },
    ],
  },
  // Time & Quantities Section
  {
    component: 'DatePicker',
    fieldName: 'startMonth',
    label: 'Start Month',
    componentProps: {
      picker: 'month',
      format: 'YYYY-MM',
    },
    rules: 'required',
  },
  // Quantity fields (quantityMeet1-12)
  ...Array.from({ length: 12 }, (_, i) => ({
    component: 'InputNumber',
    fieldName: `quantityMeet${i + 1}`,
    label: `Quantity Meet ${i + 1}`,
    rules: 'required',
  })),
]);

const [Form, formApi] = useVbenForm({
  schema: formSchemaConfig,
  submitOnChange: false,
});

// Watch for form value changes
watch(
  () => formApi.getValues(),
  (values) => {
    emit('update:modelValue', values as SupplierConMmrpFormData);
  },
  { deep: true },
);

// Initialize form with modelValue
if (props.modelValue) {
  formApi.setValues(props.modelValue);
}

// Handle form submission
async function handleSubmit() {
  const values = await formApi.validate();
  if (values) {
    emit('submit', values as SupplierConMmrpFormData);
  }
}

defineExpose({
  validate: formApi.validate,
  getValues: formApi.getValues,
  setValues: formApi.setValues,
  reset: formApi.reset,
});
</script>

<template>
  <Form @submit="handleSubmit">
    <Collapse>
      <CollapsePanel key="basic" header="Basic Information">
        <!-- Basic information fields -->
      </CollapsePanel>
      <CollapsePanel key="feedback" header="Feedback & Risk">
        <!-- Feedback and risk fields -->
      </CollapsePanel>
      <CollapsePanel key="quantities" header="Time & Quantities">
        <!-- Time and quantity fields -->
      </CollapsePanel>
    </Collapse>
  </Form>
</template>
```

### Step 5: Create API Function

Create `apps/web-antd/src/api/supplier-con-mmrp/submit.ts`:

```typescript
import { requestClient } from '#/api/request';
import type { SupplierConMmrpSubmitPayload } from '#/components/supplier-con-mmrp-form/types';

export async function submitSupplierConMmrpApi(
  payload: SupplierConMmrpSubmitPayload,
) {
  return requestClient.post<{
    code: number;
    msg: string;
    data: {
      id: number;
      status: string;
      updated_at: string;
      message: string;
    };
  }>('/edi/supplierConMmrp/submit', payload);
}
```

### Step 6: Update Reviews Page

Modify `apps/web-antd/src/views/supplier-con-mmrp/reviews/index.vue`:

1. Import the form component:

```typescript
import SupplierConMmrpForm from '#/components/supplier-con-mmrp-form';
import { submitSupplierConMmrpApi } from '#/api/supplier-con-mmrp/submit';
```

2. Replace `handleEdit` function to open form instead of JsonEditor:

```typescript
function handleEdit(record: any) {
  if (record.status === 'approved') {
    return;
  }
  isEditMode.value = true;
  editingRecord.value = record;
  // Extract form data from original_payload.data[0]
  const formData = record.original_payload?.data?.[0] || {};
  editingFormData.value = formData;
  drawerApi.open();
}
```

3. Create form submission handler:

```typescript
async function handleFormSubmit(formData: SupplierConMmrpFormData) {
  try {
    // Transform form data to API payload
    const payload: SupplierConMmrpSubmitPayload = {
      data: [
        {
          ...formData,
          // Only include conditional fields if feedbackResults is "1"
          ...(formData.feedbackResults === '1'
            ? {
                ventureType: formData.ventureType,
                ventureSpecific: formData.ventureSpecific,
                measures: formData.measures,
              }
            : {}),
        },
      ],
    };

    await submitSupplierConMmrpApi(payload);
    message.success('Review submitted successfully');
    drawerApi.close();
    gridApi.query();
  } catch (error) {
    console.error('Failed to submit review:', error);
  }
}
```

4. Update template to use form component:

```vue
<Drawer :footer="isEditMode" content-class="p-0" class="w-[80%]">
  <SupplierConMmrpForm
    v-if="isEditMode && editingFormData"
    v-model="editingFormData"
    @submit="handleFormSubmit"
  />
  <!-- Keep JsonEditor for View JSON buttons -->
  <JsonEditor
    v-else-if="editingField && editingJson !== null"
    :model-value="editingJson"
    :readonly="true"
  />
</Drawer>
```

### Step 7: Create Mock API Endpoint

Create `apps/backend-mock/api/v1/edi/supplierConMmrp/submit.post.ts`:

```typescript
import { eventHandler, readBody } from 'h3';
import { verifyAccessToken } from '~/utils/jwt-utils';
import {
  sleep,
  unAuthorizedResponse,
  useResponseSuccess,
} from '~/utils/response';

export default eventHandler(async (event) => {
  const userinfo = verifyAccessToken(event);
  if (!userinfo) {
    return unAuthorizedResponse(event);
  }

  await sleep(800);

  const body = await readBody(event);

  // Validate request structure
  if (
    !body ||
    !body.data ||
    !Array.isArray(body.data) ||
    body.data.length === 0
  ) {
    return {
      code: 400,
      msg: 'Bad Request',
      error: 'Invalid payload',
      message: 'Payload must contain a data array with at least one item',
    };
  }

  const formData = body.data[0];

  // Validate required fields
  const requiredFields = [
    'supplierCode',
    'releaseEdition',
    'materialCode',
    'plantId',
    'feedbackResults',
    'startMonth',
  ];

  for (const field of requiredFields) {
    if (!formData[field]) {
      return {
        code: 400,
        msg: 'Bad Request',
        error: 'Validation failed',
        message: `${field} is required`,
      };
    }
  }

  // Validate conditional fields when feedbackResults is "1"
  if (formData.feedbackResults === '1') {
    if (
      !formData.ventureType ||
      !formData.ventureSpecific ||
      !formData.measures
    ) {
      return {
        code: 400,
        msg: 'Bad Request',
        error: 'Validation failed',
        message:
          'ventureType, ventureSpecific, and measures are required when feedbackResults is "1"',
      };
    }
  }

  // Simulate successful submission
  return useResponseSuccess({
    id: Math.floor(Math.random() * 1000),
    status: 'approved',
    updated_at: new Date().toISOString(),
    message: 'Review submitted successfully',
  });
});
```

## Testing Checklist

- [ ] Form component renders correctly with all fields
- [ ] Collapsible sections work correctly
- [ ] Required field validation works
- [ ] Conditional fields show/hide based on feedbackResults
- [ ] Conditional field validation works when feedbackResults is "1"
- [ ] Date format validation works for startMonth
- [ ] Numeric validation works for quantityMeet fields
- [ ] Form pre-populates correctly from existing data
- [ ] Form submission transforms data correctly
- [ ] API call succeeds with correct payload
- [ ] Error handling works for validation errors
- [ ] Error handling works for API errors
- [ ] "View JSON" buttons still work (read-only mode)
- [ ] Edit button is disabled for approved records

## Next Steps

1. Implement unit tests for form validation
2. Implement component tests for form behavior
3. Implement integration tests for form submission
4. Add i18n translations for form labels
5. Style form with TailwindCSS
6. Add loading states during submission
7. Add success/error message handling
