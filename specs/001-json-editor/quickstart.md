# Quickstart: JSON Editor Component (vue3-json-editor)

**Feature**: JSON Editor Component  
**Date**: 2024-12-05  
**Editor**: vue3-json-editor

## Installation

The component will be available in `apps/web-antd/src/components/json-editor/` after implementation.

### Install Dependencies

Add to `apps/web-antd/package.json`:

```json
{
  "dependencies": {
    "vue3-json-editor": "^latest"
  }
}
```

Then run:

```bash
pnpm install
```

### Remove CodeMirror 6 Dependencies (if migrating)

Remove from `apps/web-antd/package.json`:

```json
{
  "dependencies": {
    "@codemirror/view": "^6.23.0", // REMOVE
    "@codemirror/state": "^6.4.0", // REMOVE
    "@codemirror/lang-json": "^6.0.1", // REMOVE
    "@codemirror/theme-one-dark": "^6.1.2", // REMOVE
    "@codemirror/commands": "^6.3.0", // REMOVE
    "@codemirror/language": "^6.10.0" // REMOVE
  }
}
```

## Basic Usage

### Simple Editor

```vue
<script setup lang="ts">
import { ref } from 'vue';
import JsonEditor from '#/components/json-editor';

const jsonValue = ref('{"name": "John", "age": 30}');
</script>

<template>
  <JsonEditor v-model="jsonValue" />
</template>
```

### With Object/Array Input

```vue
<script setup lang="ts">
import { ref } from 'vue';
import JsonEditor from '#/components/json-editor';

const jsonData = ref({
  name: 'John',
  age: 30,
  hobbies: ['reading', 'coding'],
});
</script>

<template>
  <JsonEditor v-model="jsonData" />
</template>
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
<script setup lang="ts">
import { ref } from 'vue';
import JsonEditor from '#/components/json-editor';
import type { JsonEditorError } from '#/components/json-editor/types';
import { message } from 'ant-design-vue';

const jsonValue = ref('{"key": "value"}');

function handleChange(value: string, isValid: boolean) {
  console.log('Value changed:', value);
  console.log('Is valid:', isValid);
}

function handleValidate(errors: JsonEditorError[]) {
  if (errors.length > 0) {
    message.error(`JSON validation failed: ${errors[0].message}`);
  }
}

function handleFullscreenChange(isFullscreen: boolean) {
  console.log('Fullscreen:', isFullscreen);
}

function handleThemeChange(theme: 'light' | 'dark') {
  console.log('Theme changed to:', theme);
}
</script>

<template>
  <JsonEditor
    v-model="jsonValue"
    @change="handleChange"
    @validate="handleValidate"
    @fullscreen-change="handleFullscreenChange"
    @theme-change="handleThemeChange"
  />
</template>
```

## Advanced Usage

### Using Exposed Methods

```vue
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
  if (errors && errors.length > 0) {
    console.error('Validation errors:', errors);
  } else {
    console.log('JSON is valid!');
  }
}

function getCurrentValue() {
  const value = editorRef.value?.getValue();
  console.log('Current value:', value);
}

function setNewValue() {
  editorRef.value?.setValue('{"new": "value"}');
}

function toggleFullscreen() {
  // Check if already in fullscreen
  const isFullscreen = editorRef.value?.getEditor()?.isFullscreen;
  if (isFullscreen) {
    editorRef.value?.exitFullscreen();
  } else {
    editorRef.value?.enterFullscreen();
  }
}
</script>

<template>
  <div>
    <div class="mb-4">
      <Button @click="formatJson">Format JSON</Button>
      <Button @click="validateJson">Validate</Button>
      <Button @click="getCurrentValue">Get Value</Button>
      <Button @click="setNewValue">Set New Value</Button>
      <Button @click="toggleFullscreen">Toggle Fullscreen</Button>
    </div>
    <JsonEditor ref="editorRef" v-model="jsonValue" />
  </div>
</template>
```

### Integration in Table Cells

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button, Modal } from 'ant-design-vue';
import JsonEditor from '#/components/json-editor';

const visible = ref(false);
const currentJson = ref('{}');

function openEditor(json: string) {
  currentJson.value = json;
  visible.value = true;
}

function handleSave() {
  // Save the edited JSON
  console.log('Saving:', currentJson.value);
  visible.value = false;
}
</script>

<template>
  <div>
    <!-- Table cell with JSON preview -->
    <div class="flex items-center gap-2">
      <span class="truncate">{{ jsonPreview }}</span>
      <Button size="small" @click="openEditor(jsonData)"> Edit </Button>
    </div>

    <!-- Modal with JSON editor -->
    <Modal
      v-model:open="visible"
      title="Edit JSON"
      width="800px"
      @ok="handleSave"
    >
      <JsonEditor v-model="currentJson" height="500px" />
    </Modal>
  </div>
</template>
```

### Custom Styling

```vue
<template>
  <div class="json-editor-wrapper">
    <JsonEditor v-model="jsonValue" class="custom-editor" />
  </div>
</template>

<style scoped>
.json-editor-wrapper {
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  padding: 8px;
}

.custom-editor {
  /* Custom styles if needed */
}
</style>
```

## Configuration Options

### Props Summary

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `modelValue` | `string \| object \| null \| undefined` | `undefined` | JSON data to display/edit |
| `readonly` | `boolean` | `false` | Whether the editor is read-only |
| `height` | `string \| number` | `'400px'` | Editor height |
| `width` | `string \| number` | `'100%'` | Editor width |
| `theme` | `'auto' \| 'light' \| 'dark'` | `'auto'` | Editor theme |
| `showFullscreen` | `boolean` | `true` | Show fullscreen button |
| `showThemeToggle` | `boolean` | `true` | Show theme toggle button |
| `language` | `string` | `'json'` | Language mode |

### Events Summary

| Event | Payload | Description |
| --- | --- | --- |
| `update:modelValue` | `string` | Emitted when JSON value changes (v-model) |
| `change` | `string, boolean` | Emitted when content changes with validation state |
| `validate` | `JsonEditorError[]` | Emitted when validation state changes |
| `fullscreenChange` | `boolean` | Emitted when fullscreen state changes |
| `themeChange` | `'light' \| 'dark'` | Emitted when theme changes |

## Troubleshooting

### Component not loading

- Check that `vue3-json-editor` is installed: `pnpm list vue3-json-editor`
- Verify import path: `#/components/json-editor`
- Check browser console for errors

### Theme not working

- Verify `theme` prop value is one of: `'auto'`, `'light'`, `'dark'`
- Check localStorage for `json-editor-theme` key
- Ensure vue3-json-editor supports theme prop

### Fullscreen not working

- Check browser support for Fullscreen API
- Verify `showFullscreen` prop is `true`
- Check for console errors related to Fullscreen API

### Validation not working

- Ensure JSON is being parsed correctly
- Check `validate` event handler
- Verify error format matches `JsonEditorError` interface

## Next Steps

1. Review the [Component API Contract](./contracts/component-api.md) for detailed API documentation
2. Check the [Data Model](./data-model.md) for data structures and types
3. See [Research](./research.md) for implementation details and decisions
4. Review [Plan](./plan.md) for overall implementation strategy
