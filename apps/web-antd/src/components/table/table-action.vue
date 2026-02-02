<script setup lang="ts">
import type { Recordable } from '@vben/types';

import { computed } from 'vue';

import { IconifyIcon } from '@vben/icons';

import { Button, Dropdown, Menu, Popconfirm } from 'ant-design-vue';

import { useTableActions } from './composables/useTableActions';

/**
 * TableActionItem：单个表格操作按钮配置
 */
interface TableActionItem {
  /** 按钮显示的文本 */
  text: string;

  /** 图标（Iconify 名称） */
  icon?: string;

  /**
   * 点击事件处理函数。
   * 注意：不会在 normalizeActions 中被立即执行。
   * 会在用户点击按钮时执行。
   */
  onClick?: (row: any) => void;

  /** 自定义 class */
  class?: string;

  /** 按钮唯一标识（用于 emit） */
  code?: number | string;

  /**
   * 权限码（字符串或数组）
   * 会在 normalizeActions 时被 hasAccessByCodes 校验
   */
  auth?: string;

  /** 按钮类型：例如 link / primary / danger ... */
  type?: string;

  /** 是否禁用按钮 */
  disabled?: boolean;

  /**
   * Popconfirm 配置
   * 支持 title / description 为函数形式（动态生成提示）
   */
  popConfirm?: any;

  /** 按钮大小：small / middle / large */
  size?: string;

  /** 是否为危险操作（红色按钮） */
  danger?: boolean;

  /** 是否显示按钮 */
  show?: boolean;
}

defineOptions({
  name: 'TableAction',
});
const props = defineProps<{
  /** 按钮配置列表（原始 actions） */
  actions: TableActionItem[];

  /** 对齐方式：left / center / right */
  align?: string;

  /**
   * 主按钮数量上限：
   *  -1：全部放到主按钮
   *   0：全部放到下拉菜单
   *   n：最多 n 个按钮在外面，其余在 dropdown
   */
  max?: number;

  /** 动态生成 popConfirm 文案时使用 */
  nameField?: string;

  /** 动态生成 popConfirm 文案时使用 */
  nameTitle?: string;

  /** 当前行数据 */
  row?: Recordable<any>;
}>();
const emit = defineEmits<{
  (e: 'click', payload: { code: string; row: any }): void;
}>();

const { normalizeActions, groupActions } = useTableActions();

const computedActions = computed(() =>
  normalizeActions(props.actions, props.row),
);

/**
 * resolvedActions：
 * 对 normalizeActions 处理后的按钮，进一步处理 popConfirm 字段。
 * 作用：
 * - 支持 popConfirm.title / popConfirm.description 为函数
 * - 函数会注入 row、nameField、nameTitle 等信息
 */
const resolvedActions = computed(() => {
  return computedActions.value.map((action) => {
    const newAction = { ...action };

    /**
     * 如果 popConfirm.title 是函数，则执行并生成最终字符串
     * 常用于像：
     *   title: (row) => `确定删除【${row.name}】？`
     */
    if (
      newAction.popConfirm &&
      typeof newAction.popConfirm.title === 'function'
    ) {
      newAction.popConfirm = {
        ...newAction.popConfirm,
        title: newAction.popConfirm.title(props.row, {
          nameField: props.nameField,
          nameTitle: props.nameTitle,
        }),
      };
    }

    /**
     * 同理处理 popConfirm.description 为函数的情况
     */
    if (
      newAction.popConfirm &&
      typeof newAction.popConfirm.description === 'function'
    ) {
      newAction.popConfirm = {
        ...newAction.popConfirm,
        description: newAction.popConfirm.description(props.row, {
          nameField: props.nameField,
          nameTitle: props.nameTitle,
        }),
      };
    }

    return newAction;
  });
});

const grouped = computed(() =>
  groupActions(resolvedActions.value, props.row, props.max),
);

const main = computed(() => grouped.value.main);
const dropdown = computed(() => grouped.value.dropdown);

const wrapperClass = computed(() => {
  const align = props.align ?? 'center';
  return [
    'flex',
    align === 'center' && 'justify-center',
    align === 'left' && 'justify-start',
    align === 'right' && 'justify-end',
  ];
});
function onActionClick(code: string, action: any) {
  if (typeof action.onClick === 'function') {
    action.onClick();
    return;
  }
  emit('click', { code, row: props.row });
}
</script>
<template>
  <div class="flex items-center" :class="wrapperClass">
    <template v-for="btn in main" :key="btn.codename">
      <Popconfirm
        v-if="btn.popConfirm"
        :title="btn.popConfirm.title || `确定执行：${btn.text}？`"
        :ok-text="btn.popConfirm.okText || '确定'"
        :cancel-text="btn.popConfirm.cancelText || '取消'"
        @confirm="() => onActionClick(btn.code, btn)"
        :disabled="btn.disabled"
        :description="btn.popConfirm.description"
      >
        <Button
          :type="btn.type || 'link'"
          :danger="btn.danger"
          :disabled="btn.disabled"
          :loading="btn.loading"
          :size="btn.size"
          @click.prevent
          :class="btn.class"
        >
          <IconifyIcon v-if="btn.icon" :icon="btn.icon" class="mr-1" />
          {{ btn.text }}
        </Button>
      </Popconfirm>
      <Button
        v-else
        :type="btn.type || 'link'"
        :danger="btn.danger"
        :disabled="btn.disabled"
        :size="btn.size"
        :loading="btn.loading"
        @click.prevent="() => onActionClick(btn.code, btn)"
        :class="btn.class"
      >
        <IconifyIcon v-if="btn.icon" :icon="btn.icon" class="mr-1" />
        {{ btn.text }}
      </Button>
    </template>

    <Dropdown v-if="dropdown.length > 0">
      <Button size="small" type="link">
        <IconifyIcon icon="lucide:more-horizontal" />
      </Button>
      <template #overlay>
        <Menu>
          <Menu.Item
            v-for="btn in dropdown"
            :key="btn.code"
            :disabled="btn.disabled"
          >
            <Popconfirm
              v-if="btn.popConfirm"
              :title="btn.popConfirm.title || `确定执行：${btn.text}？`"
              :ok-text="btn.popConfirm.okText || '确定'"
              :cancel-text="btn.popConfirm.cancelText || '取消'"
              @confirm="() => onActionClick(btn.code, btn)"
              :disabled="btn.disabled"
              :description="btn.popConfirm.description"
            >
              <Button
                :type="btn.type || 'link'"
                :danger="btn.danger"
                :disabled="btn.disabled"
                :loading="btn.loading"
                @click.prevent
                :class="btn.class"
              >
                <IconifyIcon v-if="btn.icon" :icon="btn.icon" class="mr-1" />
                {{ btn.text }}
              </Button>
            </Popconfirm>
            <Button
              v-else
              :type="btn.type || 'link'"
              :danger="btn.danger"
              :disabled="btn.disabled"
              :loading="btn.loading"
              :class="btn.class"
              @click.prevent="() => onActionClick(btn.code, btn)"
            >
              <IconifyIcon v-if="btn.icon" :icon="btn.icon" class="mr-1" />
              {{ btn.text }}
            </Button>
          </Menu.Item>
        </Menu>
      </template>
    </Dropdown>
  </div>
</template>
<style lang="less">
.ant-dropdown .ant-dropdown-menu .ant-dropdown-menu-item {
  padding: 0;

  .ant-btn.ant-btn-link:not(.ant-dropdown-trigger) {
    display: flex;
    align-items: center;
    justify-content: left;
    width: 100%;
    padding: 12px;
  }
}
</style>
