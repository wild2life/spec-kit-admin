<!-- TableHeaderFilter.vue -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';

import { IconifyIcon as VbenIcon } from '@vben/icons';

const props = withDefaults(
  defineProps<{
    align?: 'center' | 'left' | 'right';
    field?: string;
    hasFilter?: boolean;
    modelValue?: boolean; // 控制编辑状态
    title?: string;
  }>(),
  {
    field: '',
    hasFilter: false,
    title: '',
    modelValue: false,
    align: 'center',
  },
);

const emit = defineEmits(['update:modelValue']);
const triggerRef = ref<HTMLElement | null>(null);
const isEditing = ref(props.modelValue);

watch(
  () => props.modelValue,
  (val) => {
    isEditing.value = val;
  },
);

watch(isEditing, (val) => {
  emit('update:modelValue', val);
});

function startEditing() {
  isEditing.value = true;
}

function stopEditing() {
  isEditing.value = false;
}

function handleClickOutside(event: MouseEvent) {
  if (triggerRef.value && !triggerRef.value.contains(event.target as Node)) {
    stopEditing();
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside);
});
onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside);
});
</script>

<template>
  <div
    class="table-header-filter flex items-center gap-1"
    ref="triggerRef"
    :class="{ 'justify-center': align === 'center' }"
    @click.stop
  >
    <!-- 非编辑状态：显示 title 和 icon -->
    <div
      v-if="!isEditing"
      class="title flex cursor-pointer items-center gap-1"
      @click="startEditing"
    >
      <span :class="{ 'selected-color': hasFilter }">{{ title }}</span>
      <VbenIcon
        icon="lucide:filter"
        :class="{ 'selected-color': hasFilter }"
        style="cursor: pointer"
      />
    </div>

    <!-- 编辑状态：显示输入控件 -->
    <div v-else class="w-full">
      <slot name="content"></slot>
    </div>
  </div>
</template>

<style scoped lang="scss">
.selected-color {
  color: hsl(var(--primary));
}

.title:hover {
  color: hsl(var(--primary));
}
</style>
