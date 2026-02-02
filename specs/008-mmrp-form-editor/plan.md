# Implementation Plan: Form-Based Editor for SupplierConMmrp Module

**Branch**: `008-mmrp-form-editor` | **Date**: 2025-01-24 | **Spec**: [spec.md](./spec.md) **Input**: Feature specification from `/specs/008-mmrp-form-editor/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Replace JSON editor with a form-based editor for supplierConMmrp module review records. Create a new form component that displays collapsible sections with all required fields. The form will validate required fields and conditional requirements (ventureType, ventureSpecific, measures when feedbackResults is "1"). Submit form data to a new API endpoint `/edi/supplierConMmrp/submit` with JSON payload matching the specified structure. Maintain backward compatibility for viewing functionality (View JSON buttons continue to use JSON editor in read-only mode).

## Technical Context

**Language/Version**: TypeScript 5.x (strict mode), Vue 3.x with Composition API  
**Primary Dependencies**:

- Vue 3 Composition API with `<script setup>` syntax
- VbenForm from `@vben/common-ui` for form handling
- ant-design-vue components (Input, Select, DatePicker, Collapse, etc.)
- Zod for form validation schema
- TailwindCSS for styling
- `@vben/request` RequestClient for API calls

**Storage**: N/A (form data submitted via API, no local persistence)  
**Testing**:

- Unit tests for form validation logic
- Component tests for form component behavior
- Integration tests for form submission flow

**Target Platform**: Web browser (modern browsers supporting Vue 3)  
**Project Type**: Web application (Vue 3 SPA)  
**Performance Goals**:

- Form render time < 200ms
- Form validation feedback < 100ms
- API submission response handling < 1s

**Constraints**:

- Must comply with Vue 3 Composition API patterns
- Must use Vben components (VbenDrawer, VbenForm) per constitution
- Must follow playground code style patterns
- Must use TypeScript strict mode
- Must use TailwindCSS for styling

**Scale/Scope**:

- Single module (supplierConMmrp) affected
- One new form component
- One new API endpoint integration
- ~20 form fields with conditional validation
- Single drawer-based editing interface

## Constitution Check

_GATE: Must pass before Phase 0 research. Re-check after Phase 1 design._

Verify compliance with `.specify/memory/constitution.md`:

- **Code Quality & Style**: ✅ Design follows playground code style patterns - using Vue 3 Composition API with `<script setup>`, TypeScript strict mode, and existing codebase patterns
- **Testing Standards**: ✅ Appropriate tests planned - unit tests for validation logic, component tests for form behavior, integration tests for submission flow
- **UX Consistency**: ✅ Will use Vben components - VbenDrawer for drawer container, VbenForm for form handling, ant-design-vue components (Input, Select, DatePicker, Collapse) for form fields
- **Performance**: ✅ Performance implications considered - form uses efficient Vue 3 reactivity, lazy loading not needed for single form, validation debounced appropriately
- **Component Usage**: ✅ Vben components preferred - VbenDrawer and VbenForm will be used; no custom table needed (form only)
- **Directory Structure**: ✅ Code will be placed in `apps/web-antd/src/` - new form component in `apps/web-antd/src/components/supplier-con-mmrp-form/` or `apps/web-antd/src/views/supplier-con-mmrp/reviews/components/`, API integration in `apps/web-antd/src/api/`
- **Technology Stack**: ✅ Complies with Vue 3 + Composition API, TypeScript, TailwindCSS requirements

Any violations or deviations MUST be documented in the Complexity Tracking section below.

## Project Structure

### Documentation (this feature)

```text
specs/008-mmrp-form-editor/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
│   └── supplier-con-mmrp-submit-api.yaml
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
apps/web-antd/src/
├── components/
│   └── supplier-con-mmrp-form/
│       ├── index.vue              # Main form component
│       ├── types.ts               # TypeScript types for form data
│       └── validation.ts           # Zod validation schema
├── views/
│   └── supplier-con-mmrp/
│       └── reviews/
│           ├── index.vue           # Updated to use form component instead of JsonEditor
│           └── components/         # Optional: if form component is module-specific
│               └── mmrp-form.vue
└── api/
    └── supplier-con-mmrp/
        └── submit.ts                # API function for /edi/supplierConMmrp/submit

apps/backend-mock/api/v1/edi/
└── supplierConMmrp/
    └── submit.post.ts               # Mock API endpoint for development
```

**Structure Decision**: Form component will be placed in `apps/web-antd/src/components/supplier-con-mmrp-form/` as a reusable component. The reviews page will import and use this component. API integration follows existing patterns in `apps/web-antd/src/api/` directory.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
| --------- | ---------- | ------------------------------------ |
| N/A       | N/A        | N/A                                  |
