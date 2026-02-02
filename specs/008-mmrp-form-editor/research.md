# Research: Form-Based Editor for SupplierConMmrp Module

**Feature**: 008-mmrp-form-editor  
**Date**: 2025-01-24  
**Status**: Complete

## Research Questions

### 1. Form Component Architecture

**Question**: How should the form component be structured to replace JsonEditor while maintaining compatibility with existing drawer patterns?

**Decision**: Create a new dedicated form component (`SupplierConMmrpForm`) that follows VbenForm patterns and integrates with VbenDrawer. The component will be self-contained with its own validation schema and data transformation logic.

**Rationale**:

- VbenForm is the standard form component per constitution (Principle III, V)
- Self-contained component ensures reusability and maintainability
- Follows existing patterns in codebase (see `apps/web-antd/src/components/json-editor/`)
- Separates concerns: form logic separate from drawer/page logic

**Alternatives considered**:

- Inline form in reviews page: Rejected - violates component reusability and separation of concerns
- Extend JsonEditor component: Rejected - user requirement explicitly states "不能使用JsonEditor组件" (cannot use JsonEditor component)

**References**:

- `apps/web-antd/src/components/json-editor/index.vue` - Component structure pattern
- `apps/web-antd/src/adapter/form.ts` - VbenForm setup and usage
- `packages/@core/ui-kit/form-ui/src/vben-use-form.ts` - Form API patterns

### 2. Form Validation Strategy

**Question**: How should form validation be implemented to handle required fields and conditional requirements?

**Decision**: Use Zod schema validation integrated with VbenForm. Create a Zod schema that includes:

- Required field validation for all mandatory fields
- Conditional validation rules that check `feedbackResults` value
- Format validation for `startMonth` (yyyy-MM format)
- Numeric validation for `quantityMeet1-12` fields

**Rationale**:

- Zod is already integrated with VbenForm (see `apps/web-antd/src/adapter/form.ts`)
- Provides type-safe validation with TypeScript
- Supports conditional validation through schema refinement
- Consistent with existing form validation patterns in codebase

**Alternatives considered**:

- Manual validation functions: Rejected - less type-safe and harder to maintain
- Vee-validate only: Rejected - Zod provides better schema definition and type inference

**References**:

- `apps/web-antd/src/adapter/form.ts` - Zod integration with VbenForm
- `packages/@core/ui-kit/form-ui/src/form-render/form-field.vue` - Validation rendering

### 3. Collapsible Form Sections

**Question**: How should form fields be organized into collapsible sections for better UX?

**Decision**: Use ant-design-vue `Collapse` component to organize form fields into logical sections:

- Basic Information (supplierCode, releaseEdition, materialCode, plantId)
- Feedback & Risk (feedbackResults, ventureType, ventureSpecific, measures)
- Time & Quantities (startMonth, quantityMeet1-12)

**Rationale**:

- ant-design-vue Collapse component is part of approved UI library (Principle III)
- Improves UX by organizing 20+ fields into manageable sections
- Reduces visual clutter and cognitive load
- Standard pattern in complex forms

**Alternatives considered**:

- Single scrollable form: Rejected - too many fields, poor UX
- Tabs instead of collapse: Rejected - collapse allows seeing multiple sections at once, better for form filling workflow

**References**:

- ant-design-vue Collapse component documentation
- Form organization patterns in similar complex forms

### 4. API Integration Pattern

**Question**: How should the new API endpoint `/edi/supplierConMmrp/submit` be integrated?

**Decision**: Create a new API function following existing patterns:

- Location: `apps/web-antd/src/api/supplier-con-mmrp/submit.ts`
- Use `requestClient` from `@vben/request` (same as existing API calls)
- Request format: `POST /edi/supplierConMmrp/submit` with JSON body `{"data": [...]}`
- Response handling: Use existing error handling patterns from `submitReviewApi`

**Rationale**:

- Follows existing API integration patterns (see `apps/web-antd/src/api/common/reviews.ts`)
- Consistent with codebase structure
- Reuses existing request client configuration and interceptors
- Maintains error handling consistency

**Alternatives considered**:

- Reuse existing `submitReviewApi`: Rejected - user requirement specifies new endpoint `/edi/supplierConMmrp/submit`
- Custom fetch implementation: Rejected - violates consistency with existing patterns

**References**:

- `apps/web-antd/src/api/common/reviews.ts` - Existing API patterns
- `apps/web-antd/src/api/request.ts` - Request client setup
- `apps/web-antd/src/composables/useAuditLog/index.ts` - API integration in composables

### 5. Data Transformation

**Question**: How should form data be transformed to match the API payload structure?

**Decision**: Create a transformation function that:

- Converts form field values to the API payload structure
- Wraps single form data in `{"data": [formData]}`
- Handles conditional fields (omits ventureType, ventureSpecific, measures when feedbackResults is "0")
- Validates data structure before submission

**Rationale**:

- Separates form data model from API payload structure
- Allows form to have user-friendly field names and structure
- Makes API contract changes easier to handle
- Type-safe transformation with TypeScript

**Alternatives considered**:

- Direct mapping in form component: Rejected - couples form to API structure, less maintainable
- Use existing JSON editor transformation: Rejected - not applicable, form has different structure

**References**:

- API payload structure from user requirements
- Form data structure from specification

### 6. Pre-population from Existing Data

**Question**: How should existing `original_payload.data` be pre-populated into the form?

**Decision**: Create a data mapping function that:

- Extracts data from `original_payload.data[0]` (first item in array)
- Maps API field names to form field names
- Handles missing/null values gracefully (empty strings for text, 0 for numbers)
- Validates data structure before mapping

**Rationale**:

- Handles edge case where data structure might not match exactly
- Provides fallback values for missing fields
- Type-safe mapping with TypeScript
- Prevents form errors from invalid data

**Alternatives considered**:

- Direct assignment: Rejected - doesn't handle edge cases or data validation
- Complex transformation: Rejected - over-engineered for this use case

**References**:

- Form field requirements from specification
- API data structure from user requirements

### 7. Conditional Field Display

**Question**: How should conditional fields (ventureType, ventureSpecific, measures) be shown/hidden based on feedbackResults value?

**Decision**: Use reactive computed properties and `v-if` directives to conditionally render fields. When `feedbackResults` changes to "0", hide and clear conditional fields. When it changes to "1", show and require conditional fields.

**Rationale**:

- Standard Vue 3 reactivity pattern
- Immediate UI feedback when feedbackResults changes
- Clear user experience - fields appear/disappear based on selection
- Validation automatically adjusts based on visibility

**Alternatives considered**:

- Always show but disable: Rejected - creates confusion, better UX to hide irrelevant fields
- Separate forms: Rejected - unnecessary complexity

**References**:

- Vue 3 Composition API reactivity patterns
- Conditional rendering best practices

### 8. Integration with useAuditLog Composable

**Question**: How should the form component integrate with existing `useAuditLog` composable?

**Decision**: Modify `supplier-con-mmrp/reviews/index.vue` to:

- Replace `openJsonEditor` call with custom form opening logic for edit mode
- Keep `openJsonEditor` for "View JSON" functionality (read-only)
- Use custom drawer with form component instead of JsonEditor
- Handle form submission separately from composable's `onConfirm`

**Rationale**:

- Maintains backward compatibility for viewing functionality
- Allows custom form submission logic
- Reuses drawer management from composable where possible
- Follows existing pattern of module-specific customizations

**Alternatives considered**:

- Extend useAuditLog composable: Rejected - would affect all modules, violates single responsibility
- Create new composable: Rejected - over-engineering, simple custom logic in page component is sufficient

**References**:

- `apps/web-antd/src/views/supplier-con-mmrp/reviews/index.vue` - Current implementation
- `apps/web-antd/src/composables/useAuditLog/index.ts` - Composable patterns

## Technology Decisions Summary

| Decision Area | Technology/Pattern | Rationale |
| --- | --- | --- |
| Form Component | VbenForm with Zod schema | Constitution compliance, type safety |
| UI Components | ant-design-vue (Input, Select, DatePicker, Collapse) | Approved UI library, consistent UX |
| Validation | Zod schema with conditional rules | Type-safe, integrated with VbenForm |
| API Client | @vben/request RequestClient | Consistent with existing patterns |
| Form Organization | ant-design-vue Collapse | Better UX for complex forms |
| Styling | TailwindCSS | Constitution requirement |
| Component Structure | Self-contained component in `components/` | Reusability, separation of concerns |

## Unresolved Questions

None - all research questions have been resolved with clear decisions and rationale.

## Next Steps

1. Create data model documentation (data-model.md)
2. Create API contract documentation (contracts/)
3. Create quickstart guide (quickstart.md)
4. Update agent context with new technology decisions
