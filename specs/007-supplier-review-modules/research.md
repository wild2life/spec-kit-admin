# Research: Product First Pass Rate Manual Review Module

**Feature**: Product First Pass Rate Manual Review  
**Date**: 2025-01-27  
**Status**: Complete

## Research Questions

### 1. Component Reuse Strategy

**Question**: Should we create a new composable for reviews or reuse existing useAuditLog?

**Decision**: Reuse existing `useAuditLog` composable with modifications for reviews functionality.

**Rationale**:

- `useAuditLog` already provides form configuration, grid configuration, and JSON editor functionality
- The reviews page needs the same table structure and search form as audits page
- JsonEditor component already supports editing (readonly=false)
- The composable already handles submit functionality via `onConfirm` callback
- Only difference: reviews page shows only invalid/pending records, audits shows all records

**Alternatives Considered**:

- Create new `useReviewLog` composable: Rejected - unnecessary duplication
- Modify useAuditLog to support both audits and reviews: Accepted - cleaner approach

### 2. API Endpoint Pattern and Implementation

**Question**: What is the API endpoint pattern for reviews and where should it be implemented?

**Decision**: Use `GET /edi/{endpoint}/reviews` following the same pattern as audits. Implement `getReviewsApi` function in `api/common/reviews.ts` (unified common API file), following the same pattern as `getAuditsApi` in `api/common/audits.ts`.

**Rationale**:

- Consistent with existing pattern: `/edi/{endpoint}/audits` for audits, `/edi/{endpoint}/reviews` for reviews
- Matches patterns in specs 005-additional-data-modules and 001-material-master-data
- Backend mock already implements this pattern for supplierConMmrp and supplierConDate
- User requirement: "/edi/{endpoint}/reviews放到api/common文件里"
- Unified API approach reduces code duplication - no need for module-specific API files
- Same pattern as audits API: `getAuditsApi(endpoint, params)` → `getReviewsApi(endpoint, params)`

**Alternatives Considered**:

- Custom endpoint: Rejected - breaks consistency
- Different path structure: Rejected - would require backend changes
- Module-specific API files: Rejected - unnecessary duplication, breaks user requirement for unified common API

### 3. Route Structure

**Question**: What should be the route path for reviews page?

**Decision**: `/supplier_pro_first_passyield/reviews` (matching audits route pattern).

**Rationale**:

- Audits route: `/supplier_pro_first_passyield/audits`
- Reviews route: `/supplier_pro_first_passyield/reviews`
- Consistent naming pattern across all modules
- Matches user requirement: "路由页面为 xxxx / reviews"

**Alternatives Considered**:

- Different route structure: Rejected - breaks consistency

### 4. JsonEditor Interaction Pattern

**Question**: How should the Edit button interaction work?

**Decision**: Use same interaction as "View JSON" in audits page - open Drawer with JsonEditor, but with `readonly=false` to allow editing.

**Rationale**:

- User requirement: "点击交互同View JSON"
- JsonEditor component already supports both readonly and editable modes
- Same Drawer component (VbenDrawer) can be reused
- The composable's `onConfirm` callback already handles submission

**Alternatives Considered**:

- Custom edit modal: Rejected - breaks UX consistency
- Inline editing: Rejected - too complex for JSON payload editing

### 5. Internationalization Strategy

**Question**: Should we create new i18n keys or reuse existing productFirstPassRate keys?

**Decision**: Extend existing `productFirstPassRate` i18n files with reviews-specific keys.

**Rationale**:

- User requirement: "国际化字段可以使用productFirstPassRate文件中的，需求重新定义"
- Existing keys can be reused for common terms (table headers, filters)
- New keys needed: "reviews" (for menu), "edit" (for button), "submit" (for action)
- Maintains consistency with audits page structure

**Alternatives Considered**:

- Separate i18n file: Rejected - unnecessary fragmentation
- Reuse all keys: Rejected - some reviews-specific keys needed

### 6. Table and Form Structure

**Question**: Should reviews page use the same table structure as audits page?

**Decision**: Yes, use identical table structure and search form as audits page.

**Rationale**:

- User requirement: "表格和搜索表单同audits页面"
- Same data structure (ReviewRecord type)
- Same filters (user, status, time range)
- Only difference: API endpoint and operation column (Edit button instead of View JSON)

**Alternatives Considered**:

- Different table structure: Rejected - breaks user requirement
- Simplified form: Rejected - breaks consistency

### 7. Submit API Pattern

**Question**: How should the submit API work?

**Decision**: Use shared `submitReviewApi` from `#/api/common/reviews` with entire payload object as request body.

**Rationale**:

- Spec requirement: "POST /submit-reviews/{id}" with entire payload object
- Already implemented in useAuditLog composable's `onConfirm` callback
- Consistent across all modules
- No changes needed to API function

**Alternatives Considered**:

- Module-specific submit API: Rejected - unnecessary duplication
- Different request format: Rejected - breaks spec requirement

## Technical Decisions Summary

1. **Reuse useAuditLog composable** - No new composable needed
2. **API endpoint**: `GET /edi/supplierProFirstPassyield/reviews` - Standard pattern
3. **API implementation**: Unified `getReviewsApi` in `api/common/reviews.ts` - No module-specific API files
4. **Route**: `/supplier_pro_first_passyield/reviews` - Matches audits pattern
5. **JsonEditor interaction**: Same as "View JSON" but editable - Reuse existing component
6. **i18n**: Extend productFirstPassRate files - Reuse existing structure
7. **Table/Form**: Identical to audits page - Reuse same configuration
8. **Submit API**: Shared submitReviewApi - Already implemented

## Implementation Approach

- **Minimal new code**: Reuse existing composables, components, and patterns
- **Consistency**: Follow exact same patterns as audits page
- **Extensibility**: Easy to replicate for other 6 modules in User Story 3

## Dependencies

- Existing `useAuditLog` composable (no changes needed)
- Existing `JsonEditor` component (supports editing)
- Existing `submitReviewApi` function (already implemented)
- New `getReviewsApi` function in `api/common/reviews.ts` (to be created, following `getAuditsApi` pattern)
- Existing route structure pattern (extend product-first-pass-rate.ts)
- Existing i18n structure (extend productFirstPassRate.json files)

## Open Questions

None - all research questions resolved.
