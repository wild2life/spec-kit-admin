# Research: Additional MES Data Modules

**Date**: 2024-12-19  
**Feature**: Additional MES Data Modules

## Research Findings

### 1. Route Structure Pattern

**Decision**: Use nested route structure with module-specific parent routes and child routes `/audits` and `/reviews` for each of the 8 modules.

**Rationale**:

- Follows Vue Router best practices for hierarchical menu structures
- Matches user requirement for nested routes reflecting menu hierarchy
- Consistent with existing Material Master Data module route pattern
- Each module has its own route path variable as specified by user

**Route Paths**:

- BOM Master Data: `/sqe_supplier_bom/audits`, `/sqe_supplier_bom/reviews`
- Incoming Inspection Data: `/pro_material_stock/audits`, `/pro_material_stock/reviews`
- Process Route: `/supplier_pro_process_sub/audits`, `/supplier_pro_process_sub/reviews`
- Station First Pass Rate: `/supplier_pro_station_first_passyield/audits`, `/supplier_pro_station_first_passyield/reviews`
- OEE Time Details: `/supplier_pro_oee_time_details/audits`, `/supplier_pro_oee_time_details/reviews`
- Process Equipment: `/supplier_pro_process_equipment/audits`, `/supplier_pro_process_equipment/reviews`
- Product First Pass Rate: `/supplier_pro_first_passyield/audits`, `/supplier_pro_first_passyield/reviews`
- OEE Achievement Rate: `/supplier_pro_oee_achievement_rate/audits`, `/supplier_pro_oee_achievement_rate/reviews`

**Implementation**:

- One route configuration file per module in `apps/web-antd/src/router/routes/modules/`
- Each file defines parent route with module path and two child routes (audits, reviews)
- Route configuration follows Material Master Data module pattern

**Alternatives considered**:

- Single route file with all modules: Rejected - too large, harder to maintain
- Dynamic route generation: Rejected - overkill for static menu structure, less type-safe

### 2. Table Implementation Pattern

**Decision**: Use `useVbenVxeGrid` composable for all table implementations, following Material Master Data module patterns.

**Rationale**:

- Required by constitution (Principle V)
- Reference implementation exists in Material Master Data module
- Provides built-in pagination, filtering, and form integration
- Consistent with Vben template patterns
- Reusing existing patterns ensures consistency across all 8 modules

**Implementation**:

- Follow pattern from Material Master Data module (`apps/web-antd/src/views/material-master-data/audits/index.vue` and `reviews/index.vue`)
- Use `VbenFormProps` for filter form configuration
- Use `VxeTableGridOptions` for table configuration
- Integrate with API using `proxyConfig.ajax.query`
- All 16 tables (8 audits + 8 reviews) will use the same pattern

**Alternatives considered**:

- Custom table implementation: Rejected - violates constitution
- Direct ant-design-vue Table: Rejected - doesn't match template patterns

### 3. API Integration Pattern

**Decision**: Use `@vben/request` RequestClient with base URL configuration, following Material Master Data module patterns.

**Rationale**:

- Standard pattern in Vben template (see `apps/web-antd/src/api/request.ts`)
- Provides interceptors for authentication, error handling, and response formatting
- Consistent with Material Master Data module API implementation
- Base URL: `https://edi.imotion.ai/api/v1`

**API Endpoint Patterns**:

- Audits: `GET /edi/{module}/audits` (8 endpoints, one per module)
- Reviews: `GET /edi/{module}/reviews` (8 endpoints, one per module)
- Submit: `POST /edi/submit-reviews/:review_id` (shared across all modules)

**Module API Variables**:

- BOM Master Data: `supplierBom`
- Incoming Inspection Data: `supplierProMaterialStock`
- Process Route: `supplierProProcess`
- Station First Pass Rate: `supplierProStationFirstPassyield`
- OEE Time Details: `supplierProOeeTimeDetails`
- Process Equipment: `supplierProProcessEquipment`
- Product First Pass Rate: `supplierProFirstPassyield`
- OEE Achievement Rate: `supplierProOeeAchievementRate`

**Request Parameters** (same for all endpoints):

- `page`: Page number for pagination
- `limit`: Number of records per page
- `user_id`: Filter by user ID
- `status`: Filter by submission status
- `created_at_from`: Filter by start date/time
- `created_at_to`: Filter by end date/time

**Implementation**:

- One API directory per module in `apps/web-antd/src/api/`
- Each module has `audits.ts` and `reviews.ts` files
- All follow the same pattern as Material Master Data module
- Shared submit API already exists in Material Master Data module

**Alternatives considered**:

- Separate API client per module: Rejected - unnecessary duplication
- Generic API client with module parameter: Rejected - less type-safe, harder to maintain

### 4. Internationalization Pattern

**Decision**: Use Vben i18n system with one JSON file per module per language, following Material Master Data module pattern.

**Rationale**:

- Consistent with existing Material Master Data module i18n structure
- Supports Chinese (zh-CN) and English (en-US) as specified
- One file per module ensures clear separation and maintainability
- Follows Vben template i18n patterns

**Implementation**:

- 16 i18n files total (8 modules × 2 languages)
- Files in `apps/web-antd/src/locales/langs/{lang}/`
- Each file contains module-specific translations (title, audits, reviews, filters, table fields, etc.)
- Use `$t()` function in components for translations

**File Naming Convention**:

- Use camelCase for file names matching module directory names
- Examples: `bomMasterData.json`, `incomingInspectionData.json`, etc.

**Alternatives considered**:

- Single i18n file for all modules: Rejected - too large, harder to maintain
- Nested structure in single file: Rejected - less clear separation

### 5. Component Reuse Strategy

**Decision**: Reuse all components and patterns from Material Master Data module, creating module-specific views that follow the same structure.

**Rationale**:

- Ensures 100% consistency across all modules (FR-029)
- Reduces development time and maintenance burden
- Follows DRY (Don't Repeat Yourself) principle
- All modules have identical interaction patterns

**Reusable Components**:

- `useVbenVxeGrid` composable for tables
- `useVbenDrawer` for edit drawer
- `JsonEditor` component for editing payload
- `VbenForm` for filter forms
- All ant-design-vue components (Button, message, etc.)

**Implementation**:

- Copy Material Master Data views as templates
- Replace module-specific strings (API endpoints, route paths, i18n keys)
- Keep all logic and structure identical
- Each module will have identical code structure with only module-specific values changed

**Alternatives considered**:

- Generic component with module parameter: Rejected - less type-safe, harder to maintain, violates constitution
- Shared base component: Rejected - adds unnecessary abstraction layer

### 6. Performance Optimization Strategy

**Decision**: Use code splitting, lazy loading, and shared component code to minimize bundle size and improve performance.

**Rationale**:

- 16 pages total (8 modules × 2 pages) could significantly increase bundle size
- Code splitting per module ensures only needed code is loaded
- Shared components reduce duplication
- Lazy loading routes improves initial load time

**Implementation**:

- Lazy load all route components using dynamic imports
- Share common components (JsonEditor, useVbenVxeGrid, etc.)
- Code splitting at module level
- Pagination for large datasets (up to 10,000 records per module)

**Performance Targets**:

- Initial page load < 1.5 seconds per module
- JS first bundle < 120KB (with code splitting)
- Filter operations < 2 seconds
- Table rendering supports up to 10,000 records with pagination

**Alternatives considered**:

- No code splitting: Rejected - would result in very large bundle size
- Component-level code splitting: Rejected - too granular, unnecessary overhead

### 7. Mobile Responsive Layout Approach

**Decision**: Reuse responsive patterns from Material Master Data module.

**Rationale**:

- Material Master Data module already implements responsive design
- Consistent UX across all modules
- No need to reinvent responsive patterns

**Implementation**:

- Use TailwindCSS responsive utilities
- Follow Material Master Data module responsive breakpoints
- Ensure tables are scrollable on mobile
- Filter forms stack vertically on mobile

**Alternatives considered**:

- Custom responsive design per module: Rejected - unnecessary duplication, inconsistent UX

### 8. Shared Submit API Pattern

**Decision**: Use the existing `submitReviewApi` function from Material Master Data module for all 8 modules.

**Rationale**:

- User specified that submit API is already provided
- Single endpoint pattern: `POST /edi/submit-reviews/:review_id`
- All modules use the same submit endpoint
- Reduces code duplication

**Implementation**:

- Import `submitReviewApi` from Material Master Data API or create shared utility
- All 8 modules will use the same submit function
- Payload format is consistent across all modules (JSON with modified payload)

**Alternatives considered**:

- Module-specific submit APIs: Rejected - user specified single shared API
- Separate submit function per module: Rejected - unnecessary duplication

### 9. User Filter Implementation

**Decision**: Use `ApiSelect` component with `getUsersApi` for user filtering, following Material Master Data module pattern.

**Rationale**:

- User specified: "用户搜索使用ApiSelect组件，componentProps api为getUsersApi"
- Consistent with Material Master Data module implementation
- Provides typeahead/search functionality for user selection

**Implementation**:

- Use `ApiSelect` component in filter form
- Set `componentProps.api` to `getUsersApi`
- All 8 modules will use the same user filter implementation

**Alternatives considered**:

- Custom user search: Rejected - user specified ApiSelect component
- Different user filter per module: Rejected - unnecessary, all modules need same user filtering

### 10. Status Filter Options

**Decision**: Use status filter with options: pending, approved (and potentially others as needed).

**Rationale**:

- User specified status filter in requirements
- Material Master Data module uses status filtering
- "approved" status is critical for preventing edits (FR-015, FR-016)

**Implementation**:

- Status filter in all filter forms
- Options: pending, approved (and others as needed)
- Disable Edit button for records with "approved" status
- All 8 modules will use the same status filter options

**Alternatives considered**:

- Module-specific status values: Rejected - user specified consistent status values across modules
