<script setup lang="ts">
import { IconifyIcon as VbenIcon } from '@vben/icons';

import { Popover } from 'ant-design-vue';

withDefaults(
  defineProps<{
    field?: string;
    hasFilter?: boolean;
    title: string;
  }>(),
  {
    field: '',
    hasFilter: false,
    title: '',
  },
);
</script>

<template>
  <div class="popover-table-header-page flex-center flex">
    <span :class="{ 'selected-color': hasFilter }">{{ title }}</span>
    <Popover trigger="hover" placement="bottom">
      <VbenIcon v-if="hasFilter" class="selected-color" icon="lucide:filter" />
      <VbenIcon v-else icon="lucide:chevron-down" />
      <template #content>
        <slot name="content"></slot>
      </template>
    </Popover>
  </div>
</template>
<style lang="scss" scoped>
.selected-color {
  color: hsl(var(--primary));
}
</style>
