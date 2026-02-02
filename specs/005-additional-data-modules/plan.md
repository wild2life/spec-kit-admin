# Implementation Plan: Additional MES Data Modules

**Branch**: `005-additional-data-modules` | **Date**: 2024-12-19 | **Spec**: [spec.md](./spec.md) **Input**: Feature specification from `/specs/005-additional-data-modules/spec.md`

## Summary

Implement 8 additional MES data modules, each with two sub-menus (Review Log and Manual Review) that display and manage data from MES system. The modules will follow the same patterns as Material Master Data module, using nested Vue Router routes, Vben components for tables and forms, and integrate with external APIs. All code will follow playground code style patterns and use TypeScript with Vue 3 Composition API.

The 8 modules are:

1. BOM Master Data (BOM主数据) - route: `/sqe_supplier_bom`, API: `supplierBom`
2. Incoming Inspection Data (来料检验数据) - route: `/pro_material_stock`, API: `supplierProMaterialStock`
3. Process Route (工艺路线) - route: `/supplier_pro_process_sub`, API: `supplierProProcess`
4. Station First Pass Rate (工位一次合格率) - route: `/supplier_pro_station_first_passyield`, API: `supplierProStationFirstPassyield`
5. OEE Time Details (OEE时间明细) - route: `/supplier_pro_oee_time_details`, API: `supplierProOeeTimeDetails`
6. Process Equipment (工艺装备) - route: `/supplier_pro_process_equipment`, API: `supplierProProcessEquipment`
7. Product First Pass Rate (产品一次合格率) - route: `/supplier_pro_first_passyield`, API: `supplierProFirstPassyield`
8. OEE Achievement Rate (OEE达成率) - route: `/supplier_pro_oee_achievement_rate`, API: `supplierProOeeAchievementRate`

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

- Initial page load < 1.5 seconds per module
- JS first bundle < 120KB (with code splitting per module)
- Filter operations < 2 seconds
- Table rendering supports up to 10,000 records (with pagination/virtualization)

**Constraints**:

- Must use nested route structure reflecting menu hierarchy (module/audits, module/reviews)
- Must use Vben components (VbenModal, VbenDrawer, VbenForm, useVbenVxeGrid)
- Must follow playground code style patterns
- Must support internationalization (i18n)
- Must be mobile responsive
- API base URL: https://edi.imotion.ai/api/v1
- All modules must follow the same interaction patterns as Material Master Data module
- Submit API endpoint pattern: POST /edi/submit-reviews/:review_id (shared across all modules)

**Scale/Scope**:

- 8 modules × 2 pages each = 16 main pages (Review Log, Manual Review)
- 16 API endpoints (8 audits, 8 reviews)
- 1 shared submit API endpoint
- Support for 10,000+ records with pagination per module
- Multiple filter combinations
- Internationalization support (zh-CN, en-US)

## Constitution Check

_GATE: Must pass before Phase 0 research. Re-check after Phase 1 design._

Verify compliance with `.specify/memory/constitution.md`:

- **Code Quality & Style**: ✅ Design follows playground code style patterns - will use `<script setup>`, TypeScript strict mode, and match playground component structure. All 8 modules will reuse patterns from Material Master Data module.
- **Testing Standards**: ✅ Appropriate tests planned - unit tests for composables, component tests for complex UI, integration tests for user flows. Tests will be created for each module following the same patterns.
- **UX Consistency**: ✅ Will use Vben components (VbenModal, VbenDrawer, VbenForm) and ant-design-vue - all UI elements will use these components. All modules will have consistent UX.
- **Performance**: ✅ Performance implications considered - initial load < 1.5s per module, bundle size < 120KB with code splitting, lazy loading routes, pagination for large datasets. Code will be shared across modules to minimize bundle size.
- **Component Usage**: ✅ For tables, `useVbenVxeGrid` composable planned - will use this for all 16 tables (8 Review Log + 8 Manual Review), following playground example and Material Master Data patterns.
- **Directory Structure**: ✅ Code will be placed in `apps/web-antd/` - all business code in apps/web-antd/src, routes in router/routes/modules, views in views/, API in api/. Each module will have its own directory structure following Material Master Data pattern.
- **Technology Stack**: ✅ Complies with Vue 3 + Composition API, TypeScript, TailwindCSS requirements - all mandatory technologies.

Any violations or deviations MUST be documented in the Complexity Tracking section below.

## Project Structure

### Documentation (this feature)

```text
specs/005-additional-data-modules/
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
│   │           ├── bom-master-data.ts              # BOM Master Data routes
│   │           ├── incoming-inspection-data.ts     # Incoming Inspection Data routes
│   │           ├── process-route.ts                # Process Route routes
│   │           ├── station-first-pass-rate.ts      # Station First Pass Rate routes
│   │           ├── oee-time-details.ts             # OEE Time Details routes
│   │           ├── process-equipment.ts            # Process Equipment routes
│   │           ├── product-first-pass-rate.ts      # Product First Pass Rate routes
│   │           └── oee-achievement-rate.ts         # OEE Achievement Rate routes
│   ├── views/
│   │   ├── bom-master-data/
│   │   │   ├── audits/
│   │   │   │   └── index.vue                      # BOM Review Log page
│   │   │   └── reviews/
│   │   │       └── index.vue                      # BOM Manual Review page
│   │   ├── incoming-inspection-data/
│   │   │   ├── audits/
│   │   │   │   └── index.vue                      # Incoming Inspection Review Log
│   │   │   └── reviews/
│   │   │       └── index.vue                      # Incoming Inspection Manual Review
│   │   ├── process-route/
│   │   │   ├── audits/
│   │   │   │   └── index.vue                      # Process Route Review Log
│   │   │   └── reviews/
│   │   │       └── index.vue                      # Process Route Manual Review
│   │   ├── station-first-pass-rate/
│   │   │   ├── audits/
│   │   │   │   └── index.vue                      # Station First Pass Rate Review Log
│   │   │   └── reviews/
│   │   │       └── index.vue                      # Station First Pass Rate Manual Review
│   │   ├── oee-time-details/
│   │   │   ├── audits/
│   │   │   │   └── index.vue                      # OEE Time Details Review Log
│   │   │   └── reviews/
│   │   │       └── index.vue                      # OEE Time Details Manual Review
│   │   ├── process-equipment/
│   │   │   ├── audits/
│   │   │   │   └── index.vue                      # Process Equipment Review Log
│   │   │   └── reviews/
│   │   │       └── index.vue                      # Process Equipment Manual Review
│   │   ├── product-first-pass-rate/
│   │   │   ├── audits/
│   │   │   │   └── index.vue                      # Product First Pass Rate Review Log
│   │   │   └── reviews/
│   │   │       └── index.vue                      # Product First Pass Rate Manual Review
│   │   └── oee-achievement-rate/
│   │       ├── audits/
│   │       │   └── index.vue                      # OEE Achievement Rate Review Log
│   │       └── reviews/
│   │           └── index.vue                      # OEE Achievement Rate Manual Review
│   ├── api/
│   │   ├── bom-master-data/
│   │   │   ├── index.ts                           # BOM API exports
│   │   │   ├── audits.ts                          # BOM Review Log API
│   │   │   └── reviews.ts                         # BOM Manual Review API
│   │   ├── incoming-inspection-data/
│   │   │   ├── index.ts                           # Incoming Inspection API exports
│   │   │   ├── audits.ts                          # Incoming Inspection Review Log API
│   │   │   └── reviews.ts                         # Incoming Inspection Manual Review API
│   │   ├── process-route/
│   │   │   ├── index.ts                           # Process Route API exports
│   │   │   ├── audits.ts                          # Process Route Review Log API
│   │   │   └── reviews.ts                         # Process Route Manual Review API
│   │   ├── station-first-pass-rate/
│   │   │   ├── index.ts                           # Station First Pass Rate API exports
│   │   │   ├── audits.ts                          # Station First Pass Rate Review Log API
│   │   │   └── reviews.ts                         # Station First Pass Rate Manual Review API
│   │   ├── oee-time-details/
│   │   │   ├── index.ts                           # OEE Time Details API exports
│   │   │   ├── audits.ts                          # OEE Time Details Review Log API
│   │   │   └── reviews.ts                         # OEE Time Details Manual Review API
│   │   ├── process-equipment/
│   │   │   ├── index.ts                           # Process Equipment API exports
│   │   │   ├── audits.ts                          # Process Equipment Review Log API
│   │   │   └── reviews.ts                         # Process Equipment Manual Review API
│   │   ├── product-first-pass-rate/
│   │   │   ├── index.ts                           # Product First Pass Rate API exports
│   │   │   ├── audits.ts                          # Product First Pass Rate Review Log API
│   │   │   └── reviews.ts                         # Product First Pass Rate Manual Review API
│   │   └── oee-achievement-rate/
│   │       ├── index.ts                           # OEE Achievement Rate API exports
│   │       ├── audits.ts                          # OEE Achievement Rate Review Log API
│   │       └── reviews.ts                         # OEE Achievement Rate Manual Review API
│   └── locales/
│       └── langs/
│           ├── zh-CN/
│           │   ├── bomMasterData.json             # BOM Chinese translations
│           │   ├── incomingInspectionData.json    # Incoming Inspection Chinese translations
│           │   ├── processRoute.json              # Process Route Chinese translations
│           │   ├── stationFirstPassRate.json      # Station First Pass Rate Chinese translations
│           │   ├── oeeTimeDetails.json            # OEE Time Details Chinese translations
│           │   ├── processEquipment.json          # Process Equipment Chinese translations
│           │   ├── productFirstPassRate.json      # Product First Pass Rate Chinese translations
│           │   └── oeeAchievementRate.json        # OEE Achievement Rate Chinese translations
│           └── en-US/
│               ├── bomMasterData.json             # BOM English translations
│               ├── incomingInspectionData.json    # Incoming Inspection English translations
│               ├── processRoute.json              # Process Route English translations
│               ├── stationFirstPassRate.json      # Station First Pass Rate English translations
│               ├── oeeTimeDetails.json            # OEE Time Details English translations
│               ├── processEquipment.json          # Process Equipment English translations
│               ├── productFirstPassRate.json      # Product First Pass Rate English translations
│               └── oeeAchievementRate.json        # OEE Achievement Rate English translations
```

**Structure Decision**: Web application structure following Vben template patterns and Material Master Data module structure. Routes are defined in modules directory (one file per module), views follow feature-based organization (one directory per module with audits and reviews subdirectories), API calls are organized by feature domain (one directory per module), and i18n files are organized by feature (one JSON file per module per language). This structure ensures consistency across all 8 modules while maintaining clear separation of concerns.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

No violations - all requirements comply with constitution. The implementation will reuse existing patterns from Material Master Data module, ensuring consistency and compliance with all constitutional requirements.

## Phase 0: Research Complete

**Status**: ✅ Complete

All technical decisions have been documented in `research.md`:

- Route structure pattern (nested routes with module-specific paths)
- Table implementation pattern (useVbenVxeGrid, reused from Material Master Data)
- API integration pattern (@vben/request, following Material Master Data patterns)
- Internationalization pattern (Vben i18n, one file per module per language)
- Performance optimization strategy (code splitting, lazy loading, shared components)
- Mobile responsive layout approach (reused from Material Master Data)
- Form and modal patterns (reused from Material Master Data)
- Shared submit API pattern (single endpoint for all modules)
- User filter implementation (ApiSelect with getUsersApi)
- Status filter options (pending, approved, etc.)

**No outstanding clarifications remain.**

## Phase 1: Design Complete

**Status**: ✅ Complete

### Generated Artifacts

1. **data-model.md**: Entity definitions, relationships, validation rules, and data flow for all 8 modules. Includes DataModuleRecord entity, FilterCriteria, ApiTableResponse, and module-specific API endpoint mappings.

2. **contracts/**: OpenAPI specifications for API endpoints:
   - `submit-reviews-api.yaml`: Shared submit API endpoint used by all 8 modules
   - `bom-master-data-audits-api.yaml`: Example audits API contract for BOM Master Data
   - `bom-master-data-reviews-api.yaml`: Example reviews API contract for BOM Master Data
   - `README.md`: Documentation of API contract patterns for all 8 modules
   - All other modules follow the same pattern (documented in README)

3. **quickstart.md**: Implementation guide with code examples and step-by-step instructions for creating all 8 modules. Includes:
   - Route configuration examples
   - API file structure examples
   - View component examples
   - Internationalization file examples
   - Implementation checklist
   - Testing guidelines

### Agent Context Updated

✅ Updated `.cursor/rules/specify-rules.mdc` with:

- TypeScript 5.x (strict mode), Vue 3.x with Composition API
- Web application project type
- External API integration pattern
- Multi-module implementation pattern
- Route structure pattern for 8 modules

### Post-Design Constitution Check

_Re-checked after Phase 1 design_

- **Code Quality & Style**: ✅ Design follows playground patterns - all components will use `<script setup>`, TypeScript strict mode, and match Material Master Data module patterns
- **Testing Standards**: ✅ Appropriate tests planned - unit tests for composables, component tests for complex UI, integration tests for user flows. Tests will follow Material Master Data patterns.
- **UX Consistency**: ✅ Will use Vben components (VbenModal, VbenDrawer, VbenForm) and ant-design-vue - all UI elements will use these components, consistent across all 8 modules
- **Performance**: ✅ Performance implications considered - code splitting per module, lazy loading routes, shared component code, pagination for large datasets
- **Component Usage**: ✅ For tables, `useVbenVxeGrid` composable planned - will use this for all 16 tables, following Material Master Data patterns
- **Directory Structure**: ✅ Code will be placed in `apps/web-antd/` - all business code in apps/web-antd/src, following Material Master Data directory structure pattern
- **Technology Stack**: ✅ Complies with Vue 3 + Composition API, TypeScript, TailwindCSS requirements - all mandatory technologies

**All constitutional requirements met.**
