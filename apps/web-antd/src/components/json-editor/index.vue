<script setup lang="ts">
/**
 * JSON Editor Component
 *
 * A reusable JSON editor component using vue3-json-editor with TypeScript support.
 * Features:
 * - Syntax highlighting for JSON
 * - Real-time validation
 * - Theme switching (light/dark)
 * - Fullscreen mode
 * - Read-only mode support
 * - Table view for array data
 *
 * @component JsonEditor
 */

import type { ColumnType } from 'ant-design-vue/es/table';

import type {
  JsonEditorEmits,
  JsonEditorExposed,
  JsonEditorProps,
} from './types';

import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  shallowRef,
  watch,
} from 'vue';

import { useDebounceFn } from '@vueuse/core';
import { Button, Input, Spin, Table } from 'ant-design-vue';
import { Vue3JsonEditor } from 'vue3-json-editor';

import {
  canUseFullscreen,
  deferExecution,
  isLargeData,
  jsonValuesEqual,
  parseJsonValue,
  stringifyJsonValue,
} from './utils';

defineOptions({ name: 'JsonEditor' });

const props = withDefaults(defineProps<JsonEditorProps>(), {
  modelValue: undefined,
  readonly: false,
  showFullscreen: true,
  tableField: undefined,
  tableColumns: undefined,
  height: '100%',
});

const emit = defineEmits<JsonEditorEmits>();

// Constants
const DEBOUNCE_DELAY = 300;
const UPDATE_FLAG_RESET_DELAY = 100;
const LARGE_DATA_INIT_DELAY = 500;
const LARGE_DATA_UPDATE_DELAY = 1000;
const DEFAULT_TABLE_COLUMN_WIDTH = 120;
const DEFAULT_TABLE_PAGE_SIZE = 20;
const DEFAULT_EDITOR_HEIGHT = '100%';

const containerRef = ref<HTMLElement | null>(null);
const editorRef = ref<InstanceType<typeof Vue3JsonEditor> | null>(null);
const isLoaded = ref(false);
const isFullscreen = ref(false);
// Use type that matches vue3-json-editor's expected type (excluding null)
const internalValue = shallowRef<
  Record<string, any> | string | undefined | unknown[]
>(undefined);
const isUpdatingValue = ref(false);
const isInitializing = ref(false);
const shouldRenderEditor = ref(false);
const viewMode = ref<'json' | 'table'>('json');

// Check if fullscreen API is available
const canUseFullscreenAPI = computed(() => canUseFullscreen());

// Check if table view is available (when tableField is provided)
const canShowTableView = computed(() => !!props.tableField);

/**
 * Parse JSON and extract table data
 * Optimized as computed property to avoid redundant calculations
 */
const parsedTableData = computed<{
  columns: ColumnType[];
  data: Record<string, unknown>[];
}>(() => {
  if (!props.tableField || viewMode.value !== 'table') {
    return { columns: [], data: [] };
  }

  try {
    const parsed = parseJsonValue(internalValue.value);

    // Extract the specified field
    if (
      parsed &&
      typeof parsed === 'object' &&
      parsed !== null &&
      !Array.isArray(parsed)
    ) {
      const fieldData = (parsed as Record<string, unknown>)[props.tableField];

      if (Array.isArray(fieldData) && fieldData.length > 0) {
        // Generate columns from first item
        const firstItem = fieldData[0];
        const columns: ColumnType[] = [];

        if (typeof firstItem === 'object' && firstItem !== null) {
          Object.keys(firstItem).forEach((key) => {
            columns.push({
              dataIndex: key,
              ellipsis: true,
              key,
              title: key,
              width: DEFAULT_TABLE_COLUMN_WIDTH,
            });
          });
        } else {
          // If array items are not objects, create a single column
          columns.push({
            dataIndex: 'value',
            ellipsis: true,
            key: 'value',
            title: 'Value',
            width: DEFAULT_TABLE_COLUMN_WIDTH,
          });
        }

        return {
          columns,
          data: fieldData as Record<string, unknown>[],
        };
      }
    }

    return { columns: [], data: [] };
  } catch (error) {
    console.error('Error parsing table data:', error);
    return { columns: [], data: [] };
  }
});

// Computed table columns: use provided columns or auto-generated ones
const tableColumns = computed<ColumnType[]>(() => {
  if (props.tableColumns && props.tableColumns.length > 0) {
    return props.tableColumns;
  }
  return parsedTableData.value.columns;
});

// Computed table data with row index for identification
const tableData = computed<Record<string, unknown>[]>(() => {
  return parsedTableData.value.data.map((item, index) => ({
    ...item,
    __rowIndex: index, // 使用索引作为行的唯一标识符
  }));
});

// Check if table has data to display
const hasTableData = computed(() => {
  return tableData.value.length > 0 && tableColumns.value.length > 0;
});

// Table pagination config
const tablePagination = computed(() => ({
  pageSize: DEFAULT_TABLE_PAGE_SIZE,
  showSizeChanger: true,
  showTotal: (total: number) => `Total ${total} items`,
}));

/**
 * Switch view mode between JSON editor and table
 */
function switchViewMode(mode: 'json' | 'table') {
  viewMode.value = mode;
}

/**
 * Handle content changes from vue3-json-editor
 */
const handleChange = (
  value: Record<string, any> | string | undefined | unknown[],
) => {
  if (isUpdatingValue.value) return;

  // Update internalValue synchronously to ensure getValue() returns latest value
  internalValue.value = value;

  // Use debounced function for event emission to avoid performance issues
  debouncedEmit(value);
};

/**
 * Debounced function for event emission
 */
const debouncedEmit = useDebounceFn(
  (value: Record<string, any> | string | undefined | unknown[]) => {
    const jsonString = stringifyJsonValue(value);

    // Emit update:modelValue for v-model binding
    emit('update:modelValue', jsonString);
    // Emit change event
    emit('change', jsonString);
  },
  DEBOUNCE_DELAY,
);

/**
 * Update editor value when modelValue changes
 */
function updateEditorValue(value: JsonEditorProps['modelValue']) {
  // Only update if the value has actually changed
  if (jsonValuesEqual(value, internalValue.value)) {
    return;
  }

  isUpdatingValue.value = true;

  const updateValue = () => {
    try {
      const newValue = parseJsonValue(value);
      // Ensure the value matches the expected type (convert null to undefined)
      internalValue.value = (newValue === null ? undefined : newValue) as
        | Record<string, any>
        | string
        | undefined
        | unknown[];
    } catch (error) {
      console.error('Error updating editor value:', error);
      // Emit error event if needed
    } finally {
      // Use setTimeout to ensure the update flag is reset after the editor processes the change
      setTimeout(() => {
        isUpdatingValue.value = false;
      }, UPDATE_FLAG_RESET_DELAY);
    }
  };

  // For large data, defer update to avoid blocking UI
  if (isLargeData(value)) {
    deferExecution(updateValue, LARGE_DATA_UPDATE_DELAY);
  } else {
    updateValue();
  }
}

/**
 * Enter fullscreen mode
 */
async function enterFullscreen() {
  if (!containerRef.value) return;

  try {
    await containerRef.value.requestFullscreen();
    isFullscreen.value = true;
    emit('fullscreenChange', true);
  } catch (error) {
    console.error('Failed to enter fullscreen:', error);
  }
}

/**
 * Exit fullscreen mode
 */
async function exitFullscreen() {
  try {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
    }
    isFullscreen.value = false;
    emit('fullscreenChange', false);
  } catch (error) {
    console.error('Failed to exit fullscreen:', error);
  }
}

/**
 * Handle fullscreen change events
 */
function handleFullscreenChange() {
  isFullscreen.value = !!document.fullscreenElement;
  emit('fullscreenChange', isFullscreen.value);
}

/**
 * Handle Escape key for fullscreen
 */
function handleKeyDown(event: KeyboardEvent) {
  if (event.key === 'Escape' && isFullscreen.value) {
    exitFullscreen();
  }
}

/**
 * Watch for modelValue changes from parent
 */
watch(
  () => props.modelValue,
  (newValue) => {
    if (
      isLoaded.value &&
      !isUpdatingValue.value &&
      !jsonValuesEqual(newValue, internalValue.value)
    ) {
      updateEditorValue(newValue);
    }
  },
);

/**
 * Initialize editor on mount with deferred rendering for large data
 */
onMounted(() => {
  const initializeEditor = () => {
    isLoaded.value = true;
    shouldRenderEditor.value = true;

    // Set initial value after editor is ready
    if (props.modelValue !== null && props.modelValue !== undefined) {
      nextTick(() => {
        updateEditorValue(props.modelValue);
      });
    }
  };

  // For large data, defer rendering to avoid blocking UI
  if (
    props.modelValue !== null &&
    props.modelValue !== undefined &&
    isLargeData(props.modelValue)
  ) {
    isInitializing.value = true;
    deferExecution(() => {
      initializeEditor();
      isInitializing.value = false;
    }, LARGE_DATA_INIT_DELAY);
  } else {
    initializeEditor();
  }

  // Setup event listeners
  if (typeof document !== 'undefined') {
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('keydown', handleKeyDown);
  }
});

onBeforeUnmount(() => {
  if (typeof document !== 'undefined') {
    document.removeEventListener('fullscreenchange', handleFullscreenChange);
    document.removeEventListener('keydown', handleKeyDown);
  }
});

/**
 * Get current JSON value as string
 */
const getValue = (): string => {
  return stringifyJsonValue(internalValue.value);
};

/**
 * Set JSON value programmatically
 */
const setValue = (value: string) => {
  updateEditorValue(value);
};

/**
 * Format JSON content
 */
const format = () => {
  try {
    const value = getValue();
    if (!value.trim()) return;

    const parsed = JSON.parse(value);
    const formatted = JSON.stringify(parsed, null, 2);
    setValue(formatted);
  } catch {
    // Invalid JSON, can't format
  }
};

/**
 * Get vue3-json-editor instance
 */
const getEditor = (): null | unknown => {
  return editorRef.value;
};

defineExpose<JsonEditorExposed>({
  getValue,
  setValue,
  format,
  enterFullscreen,
  exitFullscreen,
  getEditor,
});

function syncTableToJson() {
  if (!props.tableField) return;

  const parsed = parseJsonValue(internalValue.value) as Record<string, any>;
  // 移除临时的 __rowIndex 属性，只同步实际数据
  const cleanData = tableData.value.map(({ __rowIndex, ...item }) => item);
  parsed[props.tableField] = cleanData;

  internalValue.value = parsed;
  debouncedEmit(parsed);
}

type EditingCell = {
  dataIndex: null | string;
  rowKey: null | number | string;
};

const editingCell = ref<EditingCell>({
  rowKey: null,
  dataIndex: null,
});

const editingValue = ref<any>(null);

/**
 * 获取单元格的值
 */
function getCellValue(record: any, column: ColumnType): any {
  const dataIndex = Array.isArray(column.dataIndex)
    ? column.dataIndex[0]
    : column.dataIndex;
  return record[dataIndex as string];
}

/**
 * 格式化单元格显示值，空值显示 '-'
 */
function formatCellValue(value: any): string {
  if (value === null || value === undefined || value === '') {
    return '-';
  }
  return String(value);
}

function isEditingCell(record: any, column: ColumnType) {
  return (
    editingCell.value.rowKey === record.__rowIndex &&
    editingCell.value.dataIndex === column.dataIndex
  );
}

const startCellEdit = (record: any, column: ColumnType) => {
  if (props.readonly) return;
  editingCell.value = {
    rowKey: record.__rowIndex,
    dataIndex: column.dataIndex as string,
  };

  const dataIndex = Array.isArray(column.dataIndex)
    ? column.dataIndex[0]
    : column.dataIndex;
  editingValue.value = record[dataIndex as string];
};

function saveCellEdit(record: any, column: ColumnType) {
  const dataIndex = Array.isArray(column.dataIndex)
    ? column.dataIndex[0]
    : column.dataIndex;
  const key = dataIndex as string;

  if (editingValue.value !== record[key]) {
    record[key] = editingValue.value;
    syncTableToJson(); // 🔥 同步回 JSON
  }

  editingCell.value = { rowKey: null, dataIndex: null };
}

const cellEditorRef = ref();

watch(editingCell, async (val) => {
  if (val.rowKey && val.dataIndex) {
    await nextTick();
    cellEditorRef.value?.focus?.();
  }
});
</script>

<template>
  <div
    ref="containerRef"
    class="json-editor-container"
    :class="{ 'is-fullscreen': isFullscreen }"
  >
    <div v-if="showFullscreen || canShowTableView" class="json-editor-toolbar">
      <div class="toolbar-left">
        <div v-if="canShowTableView" class="view-mode-switcher">
          <Button
            :type="viewMode === 'json' ? 'primary' : 'text'"
            size="small"
            @click="switchViewMode('json')"
          >
            JSON Editor
          </Button>
          <Button
            :type="viewMode === 'table' ? 'primary' : 'text'"
            size="small"
            @click="switchViewMode('table')"
          >
            Table
          </Button>
        </div>
      </div>
      <div class="toolbar-right">
        <Button
          v-if="showFullscreen"
          type="text"
          size="small"
          @click="isFullscreen ? exitFullscreen() : enterFullscreen()"
          :title="isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'"
          :disabled="!canUseFullscreenAPI"
          aria-label="Toggle fullscreen"
        >
          {{ isFullscreen ? '⤓' : '⤢' }}
        </Button>
      </div>
    </div>
    <div
      class="json-editor-wrapper"
      :class="{ 'is-fullscreen-editor': isFullscreen }"
    >
      <!-- Table View -->
      <div v-if="viewMode === 'table' && canShowTableView" class="table-view">
        <Spin
          v-if="isInitializing || !shouldRenderEditor"
          :spinning="true"
          tip="Loading table..."
        >
          <div style="height: 400px"></div>
        </Spin>
        <Table
          v-else-if="hasTableData"
          :data-source="tableData"
          :columns="tableColumns"
          :pagination="tablePagination"
          :row-key="(record: any) => record.__rowIndex"
          :scroll="{
            x: 'max-content',
            y: isFullscreen ? 'calc(100vh - 200px)' : '600px',
          }"
          size="small"
          bordered
        >
          <template #bodyCell="{ column, record }" v-if="!props.readonly">
            <!-- 可编辑单元格 -->
            <template v-if="column.dataIndex">
              <!-- 编辑态 -->
              <template v-if="isEditingCell(record, column)">
                <Input
                  v-model:value="editingValue"
                  size="small"
                  ref="cellEditorRef"
                  @blur="saveCellEdit(record, column)"
                  @press-enter="saveCellEdit(record, column)"
                  @keydown.esc="editingCell = { rowKey: null, dataIndex: null }"
                />
              </template>

              <!-- 展示态 -->
              <template v-else>
                <div
                  class="editable-cell"
                  @dblclick="startCellEdit(record, column)"
                >
                  {{ formatCellValue(getCellValue(record, column)) }}
                </div>
              </template>
            </template>
          </template>
        </Table>
        <div
          v-else-if="!isInitializing && shouldRenderEditor"
          class="empty-table"
        >
          <p>No data found in field "{{ tableField }}"</p>
        </div>
      </div>

      <!-- JSON Editor View -->
      <div v-else class="json-editor-view">
        <Spin
          v-if="isInitializing || !shouldRenderEditor"
          :spinning="true"
          tip="Loading editor..."
        >
          <div style="height: 400px"></div>
        </Spin>
        <Vue3JsonEditor
          v-else
          ref="editorRef"
          v-model="internalValue"
          :show-btns="false"
          :expanded-on-start="false"
          :mode="readonly ? 'view' : 'code'"
          :modes="['code', 'tree', 'form', 'text', 'view']"
          lang="en"
          @json-change="handleChange"
          :style="{ height: props.height || DEFAULT_EDITOR_HEIGHT }"
        />
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.json-editor-container {
  @apply flex flex-col rounded border border-gray-300;

  height: 100%;

  .json-editor-toolbar {
    @apply flex items-center justify-between border-b border-gray-200 bg-gray-50 px-2 py-1;

    flex-shrink: 0;
    height: 40px;
  }

  .toolbar-left {
    @apply flex-1;
  }

  .view-mode-switcher {
    @apply flex gap-1;
  }

  .toolbar-right {
    @apply flex gap-1;
  }

  .json-editor-wrapper {
    height: calc(100% - 40px);
    overflow: auto;
  }

  .table-view {
    height: 100%;
    padding: 16px;
  }

  .json-editor-view {
    height: 100%;
  }

  .empty-table {
    @apply flex items-center justify-center;

    height: 200px;
    color: #999;
  }
}

:deep(.jsoneditor-vue) {
  height: 100% !important;
}

.json-editor-container.is-fullscreen {
  @apply fixed inset-0 z-50 bg-white;

  width: 100vw !important;
  height: 100vh !important;
  border: none !important;
  border-radius: 0 !important;
}
</style>
