# Implementation Plan: Material Master Data Module

**Branch**: `001-material-master-data` | **Date**: 2024-12-04 | **Spec**: [spec.md](./spec.md) **Input**: Feature specification from `/specs/001-material-master-data/spec.md`

## Summary

Implement a Material Master Data module with two sub-menus (Review Log and Manual Review) that display and manage material master data from MES system. The module will use nested Vue Router routes, Vben components for tables and forms, and integrate with external APIs. All code will follow playground code style patterns and use TypeScript with Vue 3 Composition API.

## Technical Context

**Language/Version**: TypeScript 5.x (strict mode), Vue 3.x with Composition API  
**Primary Dependencies**:

- Vue 3 (Composition API with `<script setup>`)
- ant-design-vue (UI component library)
- @vben packages (VbenModal, VbenDrawer, VbenForm, useVbenVxeGrid)
- Vue Router (nested route structure)
- @vben/request (API client)
- TailwindCSS (styling)
- dayjs (date handling)

**Storage**: N/A (data fetched from external API)  
**Testing**: Vitest (unit tests), Vue Test Utils (component tests), Playwright (E2E tests if needed)  
**Target Platform**: Web browser (desktop and mobile responsive)  
**Project Type**: Web application (frontend only, backend API integration)  
**Performance Goals**:

- Initial page load < 1.5 seconds
- JS first bundle < 120KB
- Filter operations < 2 seconds
- Table rendering supports up to 10,000 records (with pagination/virtualization)

**Constraints**:

- Must use nested route structure reflecting menu hierarchy
- Must use Vben components (VbenModal, VbenDrawer, VbenForm, useVbenVxeGrid)
- Must follow playground code style patterns
- Must support internationalization (i18n)
- Must be mobile responsive
- API base URL: https://edi.imotion.ai/api/v1

**Scale/Scope**:

- 2 main pages (Review Log, Manual Review)
- 2 API endpoints
- Support for 10,000+ records with pagination
- Multiple filter combinations
- Internationalization support (zh-CN, en-US)

## Constitution Check

_GATE: Must pass before Phase 0 research. Re-check after Phase 1 design._

Verify compliance with `.specify/memory/constitution.md`:

- **Code Quality & Style**: ✅ Design follows playground code style patterns - will use `<script setup>`, TypeScript strict mode, and match playground component structure
- **Testing Standards**: ✅ Appropriate tests planned - unit tests for composables, component tests for complex UI, integration tests for user flows
- **UX Consistency**: ✅ Will use Vben components (VbenModal, VbenDrawer, VbenForm) and ant-design-vue - all UI elements will use these components
- **Performance**: ✅ Performance implications considered - initial load < 1.5s, bundle size < 120KB, lazy loading routes, pagination for large datasets
- **Component Usage**: ✅ For tables, `useVbenVxeGrid` composable planned - will use this for both Review Log and Manual Review tables, following playground example
- **Directory Structure**: ✅ Code will be placed in `apps/web-antd/` - all business code in apps/web-antd/src, routes in router/routes/modules, views in views/, API in api/
- **Technology Stack**: ✅ Complies with Vue 3 + Composition API, TypeScript, TailwindCSS requirements - all mandatory technologies

Any violations or deviations MUST be documented in the Complexity Tracking section below.

## Project Structure

### Documentation (this feature)

```text
specs/001-material-master-data/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
apps/web-antd/
├── src/
│   ├── router/
│   │   └── routes/
│   │       └── modules/
│   │           └── material-master-data.ts    # Nested route configuration
│   ├── views/
│   │   └── material-master-data/
│   │       ├── audits/
│   │       │   └── index.vue                  # Review Log page
│   │       └── reviews/
│   │           └── index.vue                  # Manual Review page
│   ├── api/
│   │   └── material-master-data/
│   │       ├── index.ts                       # API exports
│   │       ├── audits.ts                      # Review Log API
│   │       └── reviews.ts                     # Manual Review API
│   └── locales/
│       └── langs/
│           ├── zh-CN/
│           │   └── materialMasterData.json  # Chinese translations
│           └── en-US/
│               └── materialMasterData.json  # English translations
```

**Structure Decision**: Web application structure following Vben template patterns. Routes are defined in modules directory, views follow feature-based organization, API calls are organized by feature domain, and i18n files are organized by feature.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

No violations - all requirements comply with constitution.

## Phase 0: Research Complete

**Status**: ✅ Complete

All technical decisions have been documented in `research.md`:

- Route structure pattern (nested routes)
- Table implementation pattern (useVbenVxeGrid)
- API integration pattern (@vben/request)
- Internationalization pattern (Vben i18n)
- Performance optimization strategy
- Mobile responsive layout approach
- Form and modal patterns

**No outstanding clarifications remain.**

## Phase 1: Design Complete

**Status**: ✅ Complete

### Generated Artifacts

1. **data-model.md**: Entity definitions, relationships, validation rules, and data flow
2. **contracts/audits-api.yaml**: OpenAPI specification for Review Log API endpoint
3. **contracts/reviews-api.yaml**: OpenAPI specification for Manual Review API endpoints (GET and PUT)
4. **quickstart.md**: Implementation guide with code examples and step-by-step instructions

### Agent Context Updated

✅ Updated `.cursor/rules/specify-rules.mdc` with:

- TypeScript 5.x (strict mode), Vue 3.x with Composition API
- Web application project type
- External API integration pattern

### Post-Design Constitution Check

_Re-checked after Phase 1 design_

- **Code Quality & Style**: ✅ Design follows playground patterns - all components will use `<script setup>`, TypeScript strict mode
- **Testing Standards**: ✅ Test strategy defined - unit tests for composables, component tests for UI, integration tests for flows
- **UX Consistency**: ✅ Vben components specified - VbenForm, VbenModal/VbenDrawer, useVbenVxeGrid, ant-design-vue
- **Performance**: ✅ Performance targets defined - < 1.5s load, < 120KB bundle, pagination, lazy loading
- **Component Usage**: ✅ useVbenVxeGrid specified for tables, VbenForm for filters, VbenModal/Drawer for editing
- **Directory Structure**: ✅ All code in apps/web-antd/ - routes, views, API, locales organized correctly
- **Technology Stack**: ✅ Vue 3 + Composition API, TypeScript, TailwindCSS, ant-design-vue - all compliant

**All constitution checks pass. Ready for Phase 2 (task creation).**
