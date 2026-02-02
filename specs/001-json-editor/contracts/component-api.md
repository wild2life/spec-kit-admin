# Component API Contract: JSON Editor

**Component**: `JsonEditor`  
**Location**: `apps/web-antd/src/components/json-editor/index.vue`  
**Editor**: vue3-json-editor

## Component Signature

```typescript
import type { JsonEditorProps, JsonEditorEmits, JsonEditorExposed } from './types';

// Component usage
<JsonEditor
  v-model="jsonValue"
  :readonly="false"
  height="400px"
  width="100%"
  theme="auto"
  :show-fullscreen="true"
  :show-theme-toggle="true"
  language="json"
  @change="handleChange"
  @validate="handleValidate"
  @fullscreen-change="handleFullscreenChange"
  @theme-change="handleThemeChange"
/>
```

## Props

### modelValue

- **Type**: `string | object | null | undefined`
- **Required**: No
- **Default**: `undefined`
- **Description**: JSON data to display/edit. Can be a JSON string, object, array, or null/undefined.
- **Example**:
  ```vue
  <JsonEditor v-model="jsonString" />
  <JsonEditor v-model="jsonObject" />
  ```

### readonly

- **Type**: `boolean`
- **Required**: No
- **Default**: `false`
- **Description**: Whether the editor is read-only. When true, editing is disabled.
- **Example**:
  ```vue
  <JsonEditor :readonly="true" />
  ```

### height

- **Type**: `string | number`
- **Required**: No
- **Default**: `'400px'`
- **Description**: Editor height in pixels or CSS value.
- **Example**:
  ```vue
  <JsonEditor height="600px" />
  <JsonEditor :height="500" />
  ```

### width

- **Type**: `string | number`
- **Required**: No
- **Default**: `'100%'`
- **Description**: Editor width in pixels or CSS value.
- **Example**:
  ```vue
  <JsonEditor width="100%" />
  <JsonEditor :width="800" />
  ```

### theme

- **Type**: `'auto' | 'light' | 'dark'`
- **Required**: No
- **Default**: `'auto'`
- **Description**: Editor theme. 'auto' follows system preference, 'light' uses light theme, 'dark' uses dark theme.
- **Example**:
  ```vue
  <JsonEditor theme="dark" />
  <JsonEditor theme="auto" />
  ```

### showFullscreen

- **Type**: `boolean`
- **Required**: No
- **Default**: `true`
- **Description**: Whether to show the fullscreen button.
- **Example**:
  ```vue
  <JsonEditor :show-fullscreen="true" />
  ```

### showThemeToggle

- **Type**: `boolean`
- **Required**: No
- **Default**: `true`
- **Description**: Whether to show the theme toggle button.
- **Example**:
  ```vue
  <JsonEditor :show-theme-toggle="true" />
  ```

### language

- **Type**: `string`
- **Required**: No
- **Default**: `'json'`
- **Description**: Language mode for the editor. Default is 'json'.
- **Example**:
  ```vue
  <JsonEditor language="json" />
  ```

## Events

### update:modelValue

- **Type**: `(value: string) => void`
- **Description**: Emitted when the JSON value changes (v-model).
- **Payload**: `string` - The updated JSON string value.
- **Example**:
  ```vue
  <JsonEditor @update:model-value="handleUpdate" />
  ```

### change

- **Type**: `(value: string, isValid: boolean) => void`
- **Description**: Emitted when content changes, including validation state.
- **Payload**:
  - `value: string` - The current JSON string value
  - `isValid: boolean` - Whether the JSON is valid
- **Example**:
  ```vue
  <JsonEditor @change="handleChange" />
  ```

### validate

- **Type**: `(errors: JsonEditorError[]) => void`
- **Description**: Emitted when validation state changes.
- **Payload**: `JsonEditorError[]` - Array of validation errors.
- **Example**:
  ```vue
  <JsonEditor @validate="handleValidate" />
  ```

### fullscreenChange

- **Type**: `(isFullscreen: boolean) => void`
- **Description**: Emitted when fullscreen state changes.
- **Payload**: `boolean` - Whether the editor is in fullscreen mode.
- **Example**:
  ```vue
  <JsonEditor @fullscreen-change="handleFullscreenChange" />
  ```

### themeChange

- **Type**: `(theme: 'light' | 'dark') => void`
- **Description**: Emitted when theme changes.
- **Payload**: `'light' | 'dark'` - The new theme.
- **Example**:
  ```vue
  <JsonEditor @theme-change="handleThemeChange" />
  ```

## Exposed Methods

Access via template ref:

```vue
<template>
  <JsonEditor ref="editorRef" />
</template>

<script setup lang="ts">
import { ref } from 'vue';
import type { JsonEditorExposed } from '#/components/json-editor/types';

const editorRef = ref<JsonEditorExposed>();

// Use methods
editorRef.value?.getValue();
editorRef.value?.setValue('{"key": "value"}');
editorRef.value?.format();
editorRef.value?.validate();
editorRef.value?.enterFullscreen();
editorRef.value?.exitFullscreen();
editorRef.value?.toggleTheme();
</script>
```

### getValue()

- **Returns**: `string`
- **Description**: Get the current JSON value as a string.
- **Example**:
  ```typescript
  const value = editorRef.value?.getValue();
  ```

### setValue(value: string)

- **Parameters**: `value: string` - The JSON string to set.
- **Returns**: `void`
- **Description**: Set the JSON value programmatically.
- **Example**:
  ```typescript
  editorRef.value?.setValue('{"key": "value"}');
  ```

### format()

- **Returns**: `void`
- **Description**: Format the JSON content.
- **Example**:
  ```typescript
  editorRef.value?.format();
  ```

### validate()

- **Returns**: `JsonEditorError[]`
- **Description**: Validate the JSON and return errors.
- **Example**:
  ```typescript
  const errors = editorRef.value?.validate();
  ```

### enterFullscreen()

- **Returns**: `void`
- **Description**: Enter fullscreen mode.
- **Example**:
  ```typescript
  editorRef.value?.enterFullscreen();
  ```

### exitFullscreen()

- **Returns**: `void`
- **Description**: Exit fullscreen mode.
- **Example**:
  ```typescript
  editorRef.value?.exitFullscreen();
  ```

### toggleTheme()

- **Returns**: `void`
- **Description**: Toggle between light and dark theme.
- **Example**:
  ```typescript
  editorRef.value?.toggleTheme();
  ```

### getEditor()

- **Returns**: `any | null`
- **Description**: Get the underlying vue3-json-editor instance.
- **Example**:
  ```typescript
  const editor = editorRef.value?.getEditor();
  ```

## Type Definitions

```typescript
interface JsonEditorError {
  line: number;
  column: number;
  message: string;
  severity: 'error' | 'warning';
}

interface JsonEditorProps {
  modelValue?: string | object | null | undefined;
  readonly?: boolean;
  height?: string | number;
  width?: string | number;
  theme?: 'auto' | 'light' | 'dark';
  showFullscreen?: boolean;
  showThemeToggle?: boolean;
  language?: string;
}

interface JsonEditorEmits {
  'update:modelValue': [value: string];
  change: [value: string, isValid: boolean];
  validate: [errors: JsonEditorError[]];
  fullscreenChange: [isFullscreen: boolean];
  themeChange: [theme: 'light' | 'dark'];
}

interface JsonEditorExposed {
  getValue(): string;
  setValue(value: string): void;
  format(): void;
  validate(): JsonEditorError[];
  enterFullscreen(): void;
  exitFullscreen(): void;
  toggleTheme(): void;
  getEditor(): any | null;
}
```

## Usage Examples

### Basic Usage

```vue
<template>
  <JsonEditor v-model="jsonValue" />
</template>

<script setup lang="ts">
import { ref } from 'vue';
import JsonEditor from '#/components/json-editor';

const jsonValue = ref('{"name": "John", "age": 30}');
</script>
```

### With Object Input

```vue
<template>
  <JsonEditor v-model="jsonData" />
</template>

<script setup lang="ts">
import { ref } from 'vue';
import JsonEditor from '#/components/json-editor';

const jsonData = ref({
  name: 'John',
  age: 30,
  hobbies: ['reading', 'coding'],
});
</script>
```

### Read-Only Mode

```vue
<template>
  <JsonEditor v-model="jsonValue" :readonly="true" />
</template>
```

### Custom Height and Theme

```vue
<template>
  <JsonEditor v-model="jsonValue" height="600px" theme="dark" />
</template>
```

### With Event Handlers

```vue
<template>
  <JsonEditor
    v-model="jsonValue"
    @change="handleChange"
    @validate="handleValidate"
  />
</template>

<script setup lang="ts">
import { ref } from 'vue';
import JsonEditor from '#/components/json-editor';
import type { JsonEditorError } from '#/components/json-editor/types';
import { message } from 'ant-design-vue';

const jsonValue = ref('{"key": "value"}');

function handleChange(value: string, isValid: boolean) {
  console.log('Value changed:', value, 'Valid:', isValid);
}

function handleValidate(errors: JsonEditorError[]) {
  if (errors.length > 0) {
    message.error(`JSON validation failed: ${errors[0].message}`);
  }
}
</script>
```

### Using Exposed Methods

```vue
<template>
  <div>
    <JsonEditor ref="editorRef" v-model="jsonValue" />
    <a-button @click="formatJson">Format</a-button>
    <a-button @click="validateJson">Validate</a-button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'ant-design-vue';
import JsonEditor from '#/components/json-editor';
import type { JsonEditorExposed } from '#/components/json-editor/types';

const editorRef = ref<JsonEditorExposed>();
const jsonValue = ref('{"key":"value"}');

function formatJson() {
  editorRef.value?.format();
}

function validateJson() {
  const errors = editorRef.value?.validate();
  console.log('Validation errors:', errors);
}
</script>
```

## Integration Notes

- Component uses v-model for two-way binding
- All props are optional with sensible defaults
- Events provide comprehensive change notifications
- Exposed methods allow programmatic control
- Component is fully typed with TypeScript
- Compatible with existing usage patterns in the codebase
