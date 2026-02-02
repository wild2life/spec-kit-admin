# Implementation Plan: Optimize Audit Modules Code Reuse

**Branch**: `001-optimize-audit-modules` | **Date**: 2025-01-27 | **Spec**: [spec.md](./spec.md) **Input**: Feature specification from `/specs/001-optimize-audit-modules/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Refactor all audit log modules (excluding rule management and system management) to use a shared reusable component/utility, reducing code duplication by at least 70%. All modules share the same API pattern (`/edi/{endpoint}/audits`), search filters (user, status, time range), and table structure. The only difference is the endpoint identifier and i18n key prefixes. Create a composable or shared component that accepts module configuration (endpoint, i18n prefix) and handles all common functionality including dynamic table column generation for `payload.list`.

## Technical Context

**Language/Version**: TypeScript 5.x (strict mode), Vue 3 with Composition API  
**Primary Dependencies**: Vue 3, ant-design-vue, Vben Admin framework, vue3-json-editor, VxeTable  
**Storage**: N/A (frontend-only refactoring)  
**Testing**: Vitest (unit tests), Vue Test Utils (component tests)  
**Target Platform**: Web browser (modern browsers supporting ES2020+)  
**Project Type**: Web application (Vue 3 SPA)  
**Performance Goals**:

- Component initialization < 100ms
- Table rendering with 100+ rows < 500ms
- JSON editor drawer opening < 200ms
- No bundle size increase (code reduction should offset any shared utilities)  
  **Constraints**:
- Must maintain existing functionality for all current modules
- Must use existing Vben components (VbenForm, VbenDrawer, useVbenVxeGrid)
- Must follow playground code style patterns
- Must support dynamic table columns from `payload.list` data
- Must support slot-based customization for table cells  
  **Scale/Scope**:
- ~17 audit modules to refactor (excluding rule management and system management)
- Each module currently ~300-350 lines of code
- Target: reduce to ~10-20 lines of configuration per module
- Shared component/utility: ~400-500 lines (one-time cost)

## Constitution Check

_GATE: Must pass before Phase 0 research. Re-check after Phase 1 design._

Verify compliance with `.specify/memory/constitution.md`:

- **Code Quality & Style**: ✅ Shared component/utility will follow playground code style patterns using Vue 3 Composition API with `<script setup>`, fully typed with TypeScript, no `any` types without justification
- **Testing Standards**: ✅ Unit tests for shared composable/utility logic, component tests for shared component behavior, integration tests for module-specific configurations
- **UX Consistency**: ✅ Uses existing Vben components (VbenForm, VbenDrawer, useVbenVxeGrid), ant-design-vue components (Button, Select, RangePicker), TailwindCSS for styling
- **Performance**: ✅ Code reduction (70%+) should offset any shared utility overhead; lazy loading for JsonEditor already in place; no new heavy dependencies
- **Component Usage**: ✅ Uses `useVbenVxeGrid` composable for all table implementations, VbenDrawer for JSON editor popup, VbenForm for search filters
- **Directory Structure**: ✅ Shared component/utility placed in `apps/web-antd/src/` (business code location), module-specific views remain in `apps/web-antd/src/views/{module}/audits/`
- **Technology Stack**: ✅ Vue 3 + Composition API, TypeScript (strict mode), TailwindCSS, ant-design-vue - all compliant

**No violations or deviations identified.**

## Project Structure

### Documentation (this feature)

```text
specs/001-optimize-audit-modules/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
apps/web-antd/src/
├── components/
│   └── audit-log-viewer/          # NEW: Shared audit log component
│       ├── index.vue               # Main component
│       ├── types.ts                # TypeScript types
│       └── composables.ts          # Shared composable logic
├── composables/
│   └── useAuditLog.ts              # NEW: Shared composable for audit log functionality
│       ├── index.ts                # Main composable export
│       └── types.ts                # Composable types
├── api/
│   ├── common/
│   │   ├── types.ts                # Shared AuditRecord, ApiTableResponse types
│   │   └── audits.ts               # NEW: Shared audit API utility function
│   └── {module}/
│       └── audits.ts                # Module-specific API (may be simplified)
└── views/
    └── {module}/
        └── audits/
            └── index.vue            # Module-specific view (simplified to config only)
```

**Structure Decision**:

- Create a shared composable `useAuditLog` in `apps/web-antd/src/composables/useAuditLog/` that encapsulates all common audit log functionality
- Optionally create a shared component `AuditLogViewer` in `apps/web-antd/src/components/audit-log-viewer/` if component-based approach is preferred
- Create shared API utility function in `apps/web-antd/src/api/common/audits.ts` for making audit API calls
- Module-specific views in `apps/web-antd/src/views/{module}/audits/index.vue` become thin wrappers that configure the shared composable/component

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

No violations identified. All design decisions comply with constitution requirements.
