# Implementation Plan: Rule-Based Review System for Data Modules

**Branch**: `006-rule-based-review-modules` | **Date**: 2025-01-27 | **Spec**: [spec.md](./spec.md) **Input**: Feature specification from `/specs/006-rule-based-review-modules/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

This feature implements a rule-based review system that replaces manual review workflows across all data modules. The implementation includes: (1) adding 7 new data modules with unified review log interfaces, (2) restructuring all module menus to first-level items that directly display review logs (removing Manual Review pages), (3) implementing rule management functionality restricted to system administrators, and (4) ensuring consistent UI patterns across all modules with full internationalization support.

**Technical Approach**: The implementation follows existing patterns from Material Master Data and spec 005 modules, using Vue 3 Composition API, Vben components (VbenForm, VbenDrawer, useVbenVxeGrid), and TypeScript. All review log APIs follow the pattern `/edi/{endpoint}/audits`, and rule management uses RESTful APIs with role-based access control. The system uses standardized response formats, unified search forms (ApiSelect for users, Select for status, RangePicker for time range), and consistent table structures with drawer interactions for viewing request/response data.

## Technical Context

**Language/Version**: TypeScript 5.9.3, Vue 3.5.24  
**Primary Dependencies**: Vue 3 Composition API, ant-design-vue, Vben UI components (VbenForm, VbenDrawer, useVbenVxeGrid), Vue Router, Pinia  
**Storage**: Backend API (RESTful endpoints), no direct database access from frontend  
**Testing**: Vitest (for unit tests), Vue Test Utils (for component tests)  
**Target Platform**: Web browser (modern browsers supporting ES2020+)  
**Project Type**: Web application (frontend-only, backend API integration)  
**Performance Goals**: Page load < 3 seconds, filter results < 2 seconds, drawer open < 1 second, support 10,000+ records with pagination  
**Constraints**: Bundle size must remain reasonable, all components must be lazy-loaded, API calls must handle errors gracefully  
**Scale/Scope**: 15+ data modules (8 existing + 7 new), unified review log interface, rule management system, full i18n support

## Constitution Check

_GATE: Must pass before Phase 0 research. Re-check after Phase 1 design._

Verify compliance with `.specify/memory/constitution.md`:

- **Code Quality & Style**: ✅ Design follows playground code style patterns - all components use `<script setup>`, TypeScript strict mode, consistent naming conventions
- **Testing Standards**: ✅ Appropriate tests planned - unit tests for API functions, component tests for complex UI components, integration tests for user flows
- **UX Consistency**: ✅ Feature uses Vben components (VbenModal, VbenDrawer, VbenForm) and ant-design-vue - all forms use VbenForm, drawers use VbenDrawer, tables use ant-design-vue components
- **Performance**: ✅ Performance implications considered - lazy loading routes, pagination for large datasets, virtual scrolling if needed, code splitting
- **Component Usage**: ✅ For tables, `useVbenVxeGrid` composable is planned - all review log tables use useVbenVxeGrid, rule management table uses useVbenVxeGrid
- **Directory Structure**: ✅ Code placed in `apps/web-antd/` (business logic) - all new components, routes, APIs, and views in apps/web-antd/src/
- **Technology Stack**: ✅ Feature complies with Vue 3 + Composition API, TypeScript, TailwindCSS requirements - all new code uses Composition API with `<script setup>`, full TypeScript typing, TailwindCSS for styling

**Constitution Compliance**: All checks pass. No violations identified.

## Project Structure

### Documentation (this feature)

```text
specs/006-rule-based-review-modules/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
│   ├── review-logs-api.yaml
│   └── modification-rules-api.yaml
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
apps/web-antd/src/
├── router/routes/modules/
│   ├── personnel-qualification.ts        # New: 人员资质信息
│   ├── attachment-data.ts                 # New: 附件类数据
│   ├── supplier-basic-info.ts             # New: 供应商基础信息
│   ├── process-control-quality.ts         # New: 过程控制项质量数据
│   ├── production-scheduling.ts            # New: 排产数据
│   ├── defect-business-data.ts            # New: 缺陷业务数据
│   ├── purchase-order-risk.ts             # New: 采购订单风险确认
│   ├── modification-rules.ts              # New: Rule management
│   └── [existing modules updated]          # Remove reviews routes, keep only audits
│
├── views/
│   ├── personnel-qualification/
│   │   └── audits/
│   │       └── index.vue                  # New: Review log page
│   ├── attachment-data/
│   │   └── audits/
│   │       └── index.vue                  # New: Review log page
│   ├── supplier-basic-info/
│   │   └── audits/
│   │       └── index.vue                  # New: Review log page
│   ├── process-control-quality/
│   │   └── audits/
│   │       └── index.vue                  # New: Review log page
│   ├── production-scheduling/
│   │   └── audits/
│   │       └── index.vue                  # New: Review log page
│   ├── defect-business-data/
│   │   └── audits/
│   │       └── index.vue                  # New: Review log page
│   ├── purchase-order-risk/
│   │   └── audits/
│   │       └── index.vue                  # New: Review log page
│   ├── modification-rules/
│   │   └── index.vue                      # New: Rule management page
│   └── [existing modules]
│       └── [reviews/ directories removed] # Remove Manual Review pages
│
├── api/
│   ├── personnel-qualification/
│   │   ├── audits.ts                      # New: API functions
│   │   └── constants.ts                  # New: Module constants
│   ├── attachment-data/
│   │   ├── audits.ts                      # New: API functions
│   │   └── constants.ts                  # New: Module constants
│   ├── supplier-basic-info/
│   │   ├── audits.ts                      # New: API functions
│   │   └── constants.ts                  # New: Module constants
│   ├── process-control-quality/
│   │   ├── audits.ts                      # New: API functions
│   │   └── constants.ts                  # New: Module constants
│   ├── production-scheduling/
│   │   ├── audits.ts                      # New: API functions
│   │   └── constants.ts                  # New: Module constants
│   ├── defect-business-data/
│   │   ├── audits.ts                      # New: API functions
│   │   └── constants.ts                  # New: Module constants
│   ├── purchase-order-risk/
│   │   ├── audits.ts                      # New: API functions
│   │   └── constants.ts                  # New: Module constants
│   ├── modification-rules/
│   │   ├── index.ts                       # New: Rule management APIs
│   │   └── types.ts                       # New: Type definitions
│   └── [existing modules]
│       └── [reviews.ts files removed]     # Remove Manual Review APIs
│
└── locales/langs/
    ├── zh-CN/
    │   ├── personnelQualification.json    # New: i18n keys
    │   ├── attachmentData.json            # New: i18n keys
    │   ├── supplierBasicInfo.json         # New: i18n keys
    │   ├── processControlQuality.json     # New: i18n keys
    │   ├── productionScheduling.json      # New: i18n keys
    │   ├── defectBusinessData.json       # New: i18n keys
    │   ├── purchaseOrderRisk.json         # New: i18n keys
    │   ├── modificationRules.json         # New: i18n keys
    │   └── [existing modules]
    │       └── [cleanup unused keys]      # Remove unused i18n fields
    └── en-US/
        └── [same structure as zh-CN]
```

**Structure Decision**: Web application structure following existing patterns. All new modules follow the same structure as Material Master Data module. Rule management is a separate feature module. Manual Review pages and related APIs are removed from existing modules.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

No violations identified. All design decisions comply with constitution requirements.
