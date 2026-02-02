# Data Model: JSON Editor Component with vue3-json-editor

**Feature**: JSON Editor Component  
**Date**: 2024-12-05  
**Editor**: vue3-json-editor

## Component Props

### JsonEditorProps

```typescript
interface JsonEditorProps {
  /** JSON data to display/edit (can be object, array, or string) */
  modelValue: string | object | null | undefined;

  /** Whether the editor is read-only */
  readonly?: boolean;

  /** Editor height in pixels or CSS value (default: '400px') */
  height?: string | number;

  /** Editor width in pixels or CSS value (default: '100%') */
  width?: string | number;

  /** Theme: 'light' | 'dark' | 'auto' (default: 'auto' - follows system preference) */
  theme?: 'light' | 'dark' | 'auto';

  /** Whether to show fullscreen button (default: true) */
  showFullscreen?: boolean;

  /** Whether to show theme toggle button (default: true) */
  showThemeToggle?: boolean;

  /** Language mode (default: 'json') */
  language?: string;
}
```

## Component Events

### JsonEditorEmits

```typescript
interface JsonEditorError {
  line: number;
  column: number;
  message: string;
  severity: 'error' | 'warning';
}

interface JsonEditorEmits {
  /** Emitted when JSON value changes (v-model) */
  'update:modelValue': [value: string];

  /** Emitted when content changes (includes validation state) */
  change: [value: string, isValid: boolean];

  /** Emitted when validation state changes */
  validate: [errors: JsonEditorError[]];

  /** Emitted when fullscreen state changes */
  fullscreenChange: [isFullscreen: boolean];

  /** Emitted when theme changes */
  themeChange: [theme: 'light' | 'dark'];
}
```

## Component State

### JsonEditorState

```typescript
interface JsonEditorState {
  /** Current JSON content as string */
  content: string;

  /** Whether JSON is valid */
  isValid: boolean;

  /** Current validation errors */
  errors: JsonEditorError[];

  /** Current theme */
  currentTheme: 'dark' | 'light';

  /** Whether editor is in fullscreen mode */
  isFullscreen: boolean;

  /** vue3-json-editor component instance */
  editorInstance: any | null;

  /** Whether vue3-json-editor is loaded */
  isLoaded: boolean;

  /** Editor container element reference */
  editorContainerRef: HTMLElement | null;
}
```

## Component Methods (Exposed)

### JsonEditorExposed

```typescript
interface JsonEditorExposed {
  /** Get current JSON value */
  getValue(): string;

  /** Set JSON value programmatically */
  setValue(value: string): void;

  /** Format JSON */
  format(): void;

  /** Validate JSON and return errors */
  validate(): JsonEditorError[];

  /** Enter fullscreen */
  enterFullscreen(): void;

  /** Exit fullscreen */
  exitFullscreen(): void;

  /** Toggle theme */
  toggleTheme(): void;

  /** Get vue3-json-editor instance */
  getEditor(): any | null;
}
```

## Data Flow

### Input Flow

1. Parent component passes `modelValue` prop (string, object, or null)
2. Component converts to string format if needed
3. vue3-json-editor receives the value
4. Editor displays the JSON with syntax highlighting

### Output Flow

1. User edits JSON in vue3-json-editor
2. Component detects changes
3. Component validates JSON
4. Component emits `update:modelValue` event
5. Component emits `change` event with value and validation state
6. Component emits `validate` event with errors if invalid

### Theme Flow

1. Component initializes theme from:
   - `theme` prop (if not 'auto')
   - localStorage `json-editor-theme` (if 'auto')
   - System preference (if 'auto' and no localStorage)
2. Component applies theme to vue3-json-editor
3. User toggles theme via button (if `showThemeToggle` is true)
4. Component updates theme and stores in localStorage
5. Component emits `themeChange` event

### Fullscreen Flow

1. User clicks fullscreen button (if `showFullscreen` is true)
2. Component uses Fullscreen API to enter fullscreen
3. Component tracks fullscreen state
4. Component emits `fullscreenChange` event
5. User exits fullscreen via Escape key or button
6. Component exits fullscreen and emits `fullscreenChange` event

## Validation Rules

### JSON Validation

- JSON must be valid according to JSON specification
- Empty string is considered valid (empty JSON)
- Invalid JSON triggers validation errors with:
  - Line number
  - Column number
  - Error message
  - Severity level ('error' or 'warning')

### Type Validation

- `modelValue` can be:
  - `string`: JSON string
  - `object`: JSON object or array (will be stringified)
  - `null` or `undefined`: Treated as empty string

## State Management

### Local State

- Component manages its own state for:
  - Current theme
  - Fullscreen status
  - Validation state
  - Editor instance reference

### Persistent State

- Theme preference stored in `localStorage` with key `json-editor-theme`
- Values: `'light'` or `'dark'`
- Persists across page reloads

### Reactive State

- All state changes trigger Vue reactivity
- Props changes update editor content
- Editor content changes emit events to parent

## Error Handling

### JSON Parsing Errors

- Invalid JSON is detected and reported via `validate` event
- Editor continues to function (allows editing to fix errors)
- Error indicators shown in UI (if supported by vue3-json-editor)

### Runtime Errors

- Component catches and handles errors gracefully
- Errors are logged to console
- User-friendly error messages displayed if possible

## Integration Points

### With Parent Components

- Uses v-model for two-way binding
- Emits events for change notifications
- Accepts props for configuration

### With vue3-json-editor

- Wraps vue3-json-editor component
- Maps props to vue3-json-editor's API
- Handles events from vue3-json-editor

### With ant-design-vue

- Uses Button components for controls
- Uses Modal/Drawer if needed for fullscreen overlay
- Follows ant-design-vue styling patterns

### With TailwindCSS

- Uses TailwindCSS for custom styling
- Maintains consistent spacing and colors
- Responsive design support
