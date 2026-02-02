/**
 * JSON Editor Component Types
 * vue3-json-editor implementation
 */

import type { ColumnType } from 'ant-design-vue/es/table';

export type JsonValue = null | object | string | undefined;

export interface JsonEditorProps {
  /** JSON data to display/edit (can be object, array, or string) */
  modelValue: JsonValue;

  /** Whether the editor is read-only */
  readonly?: boolean;

  /** Whether to show fullscreen button (default: true) */
  showFullscreen?: boolean;

  /** Field name to display in table view (e.g., 'data' or 'list') */
  tableField?: string;

  /** Custom table columns configuration (if not provided, columns will be auto-generated from data) */
  tableColumns?: ColumnType[];
  /** Editor height in pixels or CSS value (default: '100%') */
  height?: string;
}

export interface JsonEditorEmits {
  /** Emitted when JSON value changes (v-model) */
  'update:modelValue': [value: string];

  /** Emitted when content changes */
  change: [value: string];

  /** Emitted when fullscreen state changes */
  fullscreenChange: [isFullscreen: boolean];
}

export interface JsonEditorExposed {
  /** Get current JSON value */
  getValue(): string;

  /** Set JSON value programmatically */
  setValue(value: string): void;

  /** Format JSON */
  format(): void;

  /** Enter fullscreen */
  enterFullscreen(): void;

  /** Exit fullscreen */
  exitFullscreen(): void;

  /** Get vue3-json-editor instance */
  getEditor(): null | unknown;
}
