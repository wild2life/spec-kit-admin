# Research: JSON Editor Component with vue3-json-editor

**Feature**: JSON Editor Component  
**Date**: 2024-12-05  
**Status**: Complete  
**Editor**: vue3-json-editor

## Research Questions

### 1. vue3-json-editor Package Integration with Vue 3

**Question**: How to integrate vue3-json-editor package with Vue 3 Composition API in `apps/web-antd`?

**Decision**: Use `vue3-json-editor` npm package as a Vue 3 component wrapper. Create a Vue 3 wrapper component that:

- Imports and uses `vue3-json-editor` component
- Wraps it with custom props matching the required API (modelValue, readonly, height, width, theme, showFullscreen, showThemeToggle, language)
- Uses Vue 3 Composition API with `<script setup>` syntax
- Handles v-model binding and event emission
- Component placed in `apps/web-antd/src/components/json-editor/`

**Rationale**:

- `vue3-json-editor` provides a ready-made Vue 3 component for JSON editing
- Reduces implementation complexity compared to building from scratch
- Maintains Vue 3 patterns and TypeScript support
- Component in `apps/web-antd` follows constitution requirement for business code
- Wrapper pattern allows customization while leveraging the package's features

**Alternatives Considered**:

- CodeMirror 6 (current): Requires more custom implementation, but user specifically requested vue3-json-editor
- Monaco Editor: Larger bundle size, more complex initialization
- Custom implementation: Unnecessary complexity when a package exists
- Placing in shared packages: Violates constitution requirement that business code must be in `apps/web-antd/`

**References**:

- vue3-json-editor npm package: https://www.npmjs.com/package/vue3-json-editor
- Vue 3 Composition API documentation: https://vuejs.org/guide/extras/composition-api-faq.html

### 2. TypeScript Support

**Question**: How to enable TypeScript support with vue3-json-editor?

**Decision**:

- Use TypeScript for the wrapper component
- Define TypeScript interfaces for props and emits
- Check if vue3-json-editor package includes TypeScript definitions
- If not, create type definitions based on package API
- Use Vue 3's TypeScript support with `<script setup lang="ts">`

**Rationale**:

- TypeScript provides type safety and better developer experience
- Vue 3 has excellent TypeScript support
- Type definitions help catch errors at compile time
- Aligns with project requirements for TypeScript strict mode

**Alternatives Considered**:

- JavaScript only: Loses type safety benefits
- External type definitions: May not match actual package API

### 3. Props Mapping and API Compatibility

**Question**: How to map required props (modelValue, readonly, height, width, theme, showFullscreen, showThemeToggle, language) to vue3-json-editor's API?

**Decision**:

- Research vue3-json-editor's actual props API
- Create a wrapper component that maps our props to vue3-json-editor's props
- Handle prop transformations (e.g., theme 'auto' to light/dark based on system preference)
- Implement showFullscreen and showThemeToggle as wrapper-level controls if not supported by vue3-json-editor
- Maintain backward compatibility with existing component API

**Rationale**:

- Maintaining same API ensures no breaking changes for existing usage
- Wrapper pattern allows us to customize behavior while using the package
- Prop mapping provides flexibility to adapt package API to our needs

**Alternatives Considered**:

- Changing component API: Would require updating all existing usage
- Using vue3-json-editor props directly: May not match our requirements

### 4. Theme Switching

**Question**: How to implement light/dark theme switching with vue3-json-editor?

**Decision**:

- Check if vue3-json-editor supports theme prop
- If supported, map our theme prop ('auto', 'light', 'dark') to vue3-json-editor's theme
- If 'auto', detect system preference and apply appropriate theme
- Store theme preference in localStorage with key `json-editor-theme`
- If vue3-json-editor doesn't support themes, implement CSS-based theme switching

**Rationale**:

- Theme switching improves user experience
- localStorage persistence ensures theme preference survives page reloads
- System preference detection provides better UX

**Alternatives Considered**:

- No theme support: Poor user experience
- CSS-only themes: May not work well with vue3-json-editor's internal styling

### 5. Fullscreen Implementation

**Question**: How to implement fullscreen mode for the editor?

**Decision**:

- Check if vue3-json-editor has built-in fullscreen support
- If not, implement Fullscreen API wrapper:
  - Use `document.fullscreenElement` and Fullscreen API methods
  - Create a fullscreen container that wraps the editor
  - Handle Escape key to exit fullscreen
  - Use Vue's `ref` and reactive state to track fullscreen status
  - Use ant-design-vue Button component for fullscreen toggle control
- Show/hide fullscreen button based on `showFullscreen` prop

**Rationale**:

- Native Fullscreen API provides best user experience
- Works across modern browsers
- Consistent with ant-design-vue UI patterns
- Fullscreen mode is essential for viewing large JSON

**Alternatives Considered**:

- CSS-based fullscreen (fixed positioning): Less reliable, doesn't work well with modals
- Modal-based fullscreen: Adds complexity, Fullscreen API is simpler

### 6. Bundle Size and Performance

**Question**: What is the bundle size impact of vue3-json-editor?

**Decision**:

- Evaluate vue3-json-editor package size
- Consider lazy loading the component if bundle size is significant
- Use Vue's `defineAsyncComponent` for code splitting
- Monitor bundle size impact during implementation

**Rationale**:

- Bundle size directly impacts initial page load time
- Lazy loading ensures editor only loads when needed
- Code splitting aligns with Vue 3 best practices

**Alternatives Considered**:

- Eager loading: Would increase initial bundle size unnecessarily
- External CDN only: Less control, potential CORS issues

### 7. Component Props and API Design

**Question**: What props and events should the component expose?

**Decision**: Maintain same API as existing implementation for backward compatibility:

- Props: `modelValue` (v-model), `readonly`, `theme` ('auto' | 'light' | 'dark'), `height`, `width`, `showFullscreen`, `showThemeToggle`, `language`
- Events: `update:modelValue`, `change`, `validate` (validation errors), `fullscreenChange`, `themeChange`
- Use `defineModel` for v-model support (Vue 3.4+)
- Expose methods via `defineExpose` if needed

**Rationale**:

- Maintaining same API ensures no breaking changes for existing usage
- Consistent with Vue 3 patterns and existing components in `apps/web-antd`
- Flexible enough for various use cases

**Alternatives Considered**:

- Different API: Would require changes to existing usage in `audits/index.vue`
- More granular props: Could be added later if needed

### 8. Integration with Table Cells

**Question**: How to integrate the editor in table cells for payload/response display?

**Decision**: Use same trigger-based approach as existing implementation:

- Display formatted JSON preview in table cell (truncated if long)
- Provide Button/IconButton to open editor in fullscreen or Modal
- Use VbenModal or ant-design-vue Modal for overlay display
- Support inline editing option for smaller JSON
- Use existing patterns from `apps/web-antd/src/views/material-master-data/audits/index.vue`
- No changes needed to usage code due to same API

**Rationale**:

- Table cells have limited space, fullscreen/modal provides better UX
- Follows existing patterns in the codebase
- Maintains table layout integrity
- Uses ant-design-vue components as required by constitution
- Same API means no migration needed for existing usage

**Alternatives Considered**:

- Always inline in table: Too cramped for large JSON
- Always modal: Less convenient for quick edits

### 9. Component Location and Import Path

**Question**: Where should the component be placed and how should it be imported?

**Decision**: Keep same location as existing implementation:

- Main component: `apps/web-antd/src/components/json-editor/index.vue`
- Types: `apps/web-antd/src/components/json-editor/types.ts`
- Export: `apps/web-antd/src/components/json-editor/index.ts`
- Import path: `#/components/json-editor` (using `#/*` alias from package.json)

**Rationale**:

- Follows constitution requirement that business code must be in `apps/web-antd/`
- Consistent with existing import alias patterns (`#/*` maps to `src/*`)
- Component is application-specific, not shared across packages
- Same location as existing implementation for easy migration

**Alternatives Considered**:

- Placing in shared packages: Violates constitution
- Different directory structure: Would be inconsistent with app patterns

## Dependencies

### Required Packages

- `vue3-json-editor`: Vue 3 JSON editor component package
- `vue`: Vue 3 framework (already in dependencies)
- `ant-design-vue`: UI component library (already in dependencies)

### Package Installation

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

### Remove CodeMirror 6 Packages (if migrating)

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

### Type Definitions

- Check if vue3-json-editor includes TypeScript definitions
- If not, create type definitions in `types.ts` based on package API
- Vue 3 types from `vue` package
- TypeScript strict mode enabled

## Performance Considerations

1. **Lazy Loading**: Consider lazy loading vue3-json-editor if bundle size is significant
2. **Code Splitting**: Component will be code-split using `defineAsyncComponent` to avoid initial bundle impact
3. **Debouncing**: Validation will be debounced to avoid excessive computation (300ms debounce)
4. **Bundle Size**: Evaluate vue3-json-editor package size and impact on bundle

## Browser Compatibility

- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support (may need polyfills for Fullscreen API on older versions)
- Mobile: Limited support (fullscreen may not work on all mobile browsers)

## Security Considerations

- JSON parsing/stringifying: Use native `JSON.parse` and `JSON.stringify` with error handling
- XSS prevention: Validate JSON before parsing
- No eval or Function constructor usage
- Sanitize user input if displaying in other contexts

## Accessibility

- Ensure vue3-json-editor provides keyboard navigation
- ARIA labels should be added to controls (fullscreen button, theme toggle)
- Fullscreen toggle should be keyboard accessible
- Theme toggle should be keyboard accessible
- Use ant-design-vue Button components which have built-in accessibility features

## Migration Strategy

1. **Phase 1**: Install vue3-json-editor package
2. **Phase 2**: Update component to use vue3-json-editor while maintaining same API
3. **Phase 3**: Test vue3-json-editor implementation thoroughly
4. **Phase 4**: Remove CodeMirror 6 dependencies (if migrating)
5. **Phase 5**: Update documentation

**Note**: Since the API remains the same, existing usage in `audits/index.vue` will not require changes.
