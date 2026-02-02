# Research: Material Master Data Module

**Date**: 2024-12-04  
**Feature**: Material Master Data Module

## Research Findings

### 1. Route Structure Pattern

**Decision**: Use nested route structure with parent route `/sqe_supplier_bom` and child routes `/audits` and `/reviews`

**Rationale**:

- Follows Vue Router best practices for hierarchical menu structures
- Matches user requirement for nested routes reflecting menu hierarchy
- Consistent with existing dashboard route pattern in the codebase
- Path format `sqe_supplier_bom/xxxx` matches user specification

**Alternatives considered**:

- Flat route structure: Rejected - doesn't reflect menu hierarchy
- Dynamic route generation: Rejected - overkill for static menu structure

**Implementation**:

- Parent route: `/sqe_supplier_bom` (Material Master Data)
- Child routes: `/sqe_supplier_bom/audits` (Review Log), `/sqe_supplier_bom/reviews` (Manual Review)
- Route configuration in `apps/web-antd/src/router/routes/modules/material-master-data.ts`

### 2. Table Implementation Pattern

**Decision**: Use `useVbenVxeGrid` composable for all table implementations

**Rationale**:

- Required by constitution (Principle V)
- Reference implementation exists in `playground/src/views/examples/vxe-table/form.vue`
- Provides built-in pagination, filtering, and form integration
- Consistent with Vben template patterns

**Alternatives considered**:

- Custom table implementation: Rejected - violates constitution
- Direct ant-design-vue Table: Rejected - doesn't match template patterns

**Implementation**:

- Follow pattern from `playground/src/views/examples/vxe-table/form.vue`
- Use `VbenFormProps` for filter form configuration
- Use `VxeTableGridOptions` for table configuration
- Integrate with API using `proxyConfig.ajax.query`

### 3. API Integration Pattern

**Decision**: Use `@vben/request` RequestClient with base URL configuration

**Rationale**:

- Standard pattern in Vben template (see `apps/web-antd/src/api/request.ts`)
- Provides interceptors for authentication, error handling, and response formatting
- Supports TypeScript types for request/response
- Handles token refresh and error states automatically

**Alternatives considered**:

- Direct axios calls: Rejected - doesn't leverage template infrastructure
- Custom fetch wrapper: Rejected - reinventing existing solution

**Implementation**:

- Base URL: `https://edi.imotion.ai/api/v1`
- Use `requestClient` from `#/api/request`
- Define TypeScript interfaces for request params and responses
- Follow pattern from `apps/web-antd/src/api/core/auth.ts`

### 4. Internationalization Pattern

**Decision**: Use Vben i18n system with JSON files per feature

**Rationale**:

- Standard pattern in template (see `apps/web-antd/src/locales/`)
- Uses `$t()` function for translations
- Supports zh-CN and en-US languages
- Organized by feature domain

**Alternatives considered**:

- Hardcoded strings: Rejected - violates FR-014 requirement
- Separate i18n library: Rejected - template already provides solution

**Implementation**:

- Create `materialMasterData.json` in `locales/langs/zh-CN/` and `locales/langs/en-US/`
- Use `$t()` from `#/locales` in components
- Include translations for: menu labels, table headers, filter labels, status values, error messages

### 5. Performance Optimization Strategy

**Decision**: Implement lazy loading, code splitting, and pagination

**Rationale**:

- Initial load target: < 1.5s (user requirement)
- JS first bundle: < 120KB (user requirement)
- Support 10,000+ records (spec requirement)
- Follows Vue 3 best practices

**Alternatives considered**:

- Load all data upfront: Rejected - violates performance requirements
- No code splitting: Rejected - would exceed bundle size limit

**Implementation**:

- Lazy load route components using `() => import()`
- Use pagination in API calls (page, limit parameters)
- Implement virtual scrolling if needed for large datasets
- Code split feature modules

### 6. Mobile Responsive Layout

**Decision**: Use TailwindCSS responsive utilities and ant-design-vue responsive components

**Rationale**:

- User requirement for mobile-responsive layout
- TailwindCSS provides responsive breakpoints
- ant-design-vue components are mobile-friendly by default
- Follows constitution UX consistency principle

**Alternatives considered**:

- Separate mobile app: Rejected - overkill for simple responsive requirement
- Custom responsive implementation: Rejected - TailwindCSS already provides solution

**Implementation**:

- Use TailwindCSS responsive classes (sm:, md:, lg:)
- Ensure table is scrollable on mobile
- Stack filters vertically on mobile
- Test on common mobile breakpoints

### 7. Form and Modal Patterns

**Decision**: Use VbenForm for filters, VbenModal/VbenDrawer for data editing

**Rationale**:

- Required by constitution (Principle V)
- Consistent with template patterns
- Provides built-in validation and error handling
- Supports internationalization

**Alternatives considered**:

- Custom form components: Rejected - violates constitution
- ant-design-vue forms directly: Rejected - doesn't match template patterns

**Implementation**:

- Use VbenForm for filter forms in both pages
- Use VbenModal or VbenDrawer for editing records in Manual Review
- Follow playground examples for form configuration

## Resolved Clarifications

All technical decisions have been made based on:

- Constitution requirements
- Template patterns
- User specifications
- Industry best practices

No outstanding clarifications remain.
