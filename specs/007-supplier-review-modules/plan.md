# Implementation Plan: Product First Pass Rate Manual Review Module

**Branch**: `007-supplier-review-modules` | **Date**: 2025-01-27 | **Spec**: [spec.md](./spec.md) **Input**: Feature specification from `/specs/007-supplier-review-modules/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Implement Manual Review page for Product First Pass Rate module, allowing users to review and correct invalid supplier data from MES before pushing it to downstream systems. The page will use the same table structure and search form as the existing audits page, with an Edit button in the operation column. Clicking Edit opens a Drawer with JsonEditor component (same interaction as "View JSON" in audits page), displaying payload in both JSON and table views, allowing editing and submission via the shared submit API. Reviews API (`GET /edi/{endpoint}/reviews`) is unified in `api/common/reviews.ts` file, following the same pattern as audits API.

## Technical Context

**Language/Version**: TypeScript 5.x, Vue 3.4+ with Composition API  
**Primary Dependencies**: Vue 3, ant-design-vue, Vben Admin framework, VxeTable, vue3-json-editor  
**Storage**: N/A (frontend-only feature, data fetched from MES API)  
**Testing**: Manual testing, component testing (if applicable)  
**Target Platform**: Web browser (modern browsers supporting ES2020+)  
**Project Type**: Web application (monorepo structure)  
**Performance Goals**: Page load < 2s, filter response < 1s, drawer open < 1s  
**Constraints**: Must follow existing code patterns, use Vben components, maintain consistency with audits page  
**Scale/Scope**: Single module implementation (Product First Pass Rate), part of larger supplier review modules feature

## Constitution Check

_GATE: Must pass before Phase 0 research. Re-check after Phase 1 design._

Verify compliance with `.specify/memory/constitution.md`:

- **Code Quality & Style**: ✅ Design follows playground code style patterns - using Vue 3 Composition API with `<script setup>`, TypeScript strict mode
- **Testing Standards**: ⚠️ Manual testing planned; component tests may be added if complexity warrants
- **UX Consistency**: ✅ Uses Vben components (VbenDrawer, VbenForm via useVbenVxeGrid), ant-design-vue components (Button, Table), TailwindCSS for styling
- **Performance**: ✅ Lazy loading JsonEditor component, efficient reactivity patterns, no unnecessary re-renders
- **Component Usage**: ✅ Uses `useVbenVxeGrid` composable for table, VbenDrawer for editing interface, JsonEditor component for payload editing
- **Directory Structure**: ✅ Code placed in `apps/web-antd/src/` (business logic), mock API in `apps/backend-mock/` if needed
- **Technology Stack**: ✅ Vue 3 + Composition API, TypeScript, TailwindCSS, ant-design-vue - all compliant

**Constitution Compliance**: ✅ PASS - All requirements met. No violations.

## Project Structure

### Documentation (this feature)

```text
specs/[###-feature]/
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
├── router/routes/modules/
│   └── product-first-pass-rate.ts          # Add reviews route
├── views/product-first-pass-rate/
│   ├── audits/
│   │   └── index.vue                      # Existing (reference)
│   └── reviews/
│       └── index.vue                       # New Manual Review page
├── api/common/
│   └── reviews.ts                          # Update with getReviewsApi function
├── locales/langs/
│   ├── zh-CN/
│   │   └── productFirstPassRate.json      # Update with reviews translations
│   └── en-US/
│       └── productFirstPassRate.json       # Update with reviews translations
└── composables/
    └── useAuditLog/                        # Existing (reuse for reviews)

apps/backend-mock/api/v1/edi/
└── supplierProFirstPassyield/
    └── reviews.get.ts                      # Mock API endpoint (if needed)
```

**Structure Decision**: Web application structure following existing patterns. Reuses existing composables (useAuditLog) and components (JsonEditor, VbenDrawer). Reviews API (`getReviewsApi`) is unified in `api/common/reviews.ts` following the same pattern as `getAuditsApi` in `api/common/audits.ts`. New files: reviews route, reviews view, updated common reviews API, updated i18n files. No module-specific API files needed.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

No violations - all requirements comply with constitution.
