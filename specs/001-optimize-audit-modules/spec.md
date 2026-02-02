# Feature Specification: Optimize Audit Modules Code Reuse

**Feature Branch**: `001-optimize-audit-modules`  
**Created**: 2025-01-27  
**Status**: Draft  
**Input**: User description: "1.除了规则管理和系统管理的其余数据模块帮我进行优化，每个模块的api都是/edi/{endpoint}/audits。搜索条件和列表返回的数据也都一致（只有payload中的list有区分）

2.优化的目的是为了减少重复代码量，需要考虑未来新增数据模块的可能，为新增模块预留入口

3.需要注意的是：其中openJsonEditor打开弹窗查看payload.list，table表格的列要动态显示，支持slot显示表格内容

4.添加注释"

## User Scenarios & Testing _(mandatory)_

### User Story 1 - View Audit Logs for Any Data Module (Priority: P1)

Users can view audit logs for any data module (excluding rule management and system management modules) through a unified interface. The interface displays audit records with consistent search filters and table columns across all modules.

**Why this priority**: This is the core functionality that all modules share. Users need to access audit logs regardless of which data module they're viewing.

**Independent Test**: Can be fully tested by navigating to any audit module page, verifying that search filters (user, status, time range) work correctly, and confirming that audit records are displayed in a consistent table format with proper pagination.

**Acceptance Scenarios**:

1. **Given** a user is on any data module's audit page (e.g., Process Equipment, BOM Master Data), **When** the page loads, **Then** the search form displays user filter, status filter, and time range picker, and the table shows audit records with columns: id, user_id, username, status, endpoint, payload, response, created_at, updated_at
2. **Given** a user applies search filters (user_id, status, time range), **When** the form is submitted, **Then** the API request is sent to `/edi/{endpoint}/audits` with the correct query parameters, and the table updates with filtered results
3. **Given** audit records are displayed, **When** a user clicks pagination controls, **Then** the table loads the correct page of results from the API

---

### User Story 2 - View Payload and Response Details (Priority: P1)

Users can click on "View JSON" buttons in the payload or response columns to open a drawer that displays the JSON content. For payload fields, the drawer shows both a JSON editor view and a dynamic table view of the `payload.list` array.

**Why this priority**: This is a critical feature for users to inspect audit data details. The dynamic table view makes it easier to understand structured data in payload.list.

**Independent Test**: Can be fully tested by clicking "View JSON" on any payload or response cell, verifying that the drawer opens with the correct JSON content, and for payload fields, confirming that a table view appears showing the list data with dynamically generated columns.

**Acceptance Scenarios**:

1. **Given** an audit record is displayed in the table, **When** a user clicks "View JSON" on the payload column, **Then** a drawer opens displaying the JSON editor with the payload content, and if payload contains a `list` field, a table view appears below showing the list items with dynamically generated columns based on the actual data structure
2. **Given** an audit record is displayed in the table, **When** a user clicks "View JSON" on the response column, **Then** a drawer opens displaying only the JSON editor with the response content (no table view)
3. **Given** the payload drawer is open with a table view, **When** the payload.list contains items with different fields, **Then** the table displays all unique fields found across all items as columns, and each column header uses i18n translation if available, otherwise displays the field name
4. **Given** the drawer is open, **When** a user closes the drawer, **Then** the drawer state is cleared and ready for the next use

---

### User Story 3 - Add New Data Module with Minimal Code (Priority: P2)

Developers can add a new data module's audit page by providing minimal configuration (module identifier, API endpoint, i18n key prefix) without duplicating the entire component structure.

**Why this priority**: This addresses the requirement to reduce code duplication and provide extensibility for future modules. It enables faster development of new audit modules.

**Independent Test**: Can be fully tested by creating a new audit module page using the shared component/utility, verifying that it works identically to existing modules with only configuration changes, and confirming that no duplicate code was created.

**Acceptance Scenarios**:

1. **Given** a developer wants to add a new data module audit page, **When** they configure the module identifier, API endpoint, and i18n key prefix, **Then** the new page displays audit logs with the same functionality as existing modules without requiring code duplication
2. **Given** a new module is added, **When** the module's API endpoint follows the `/edi/{endpoint}/audits` pattern, **Then** the page automatically uses the correct API endpoint for fetching audit records
3. **Given** a new module is added, **When** the module uses standard i18n key patterns, **Then** all labels and translations are displayed correctly

---

### Edge Cases

- What happens when payload.list is empty or null? The table view should handle empty arrays gracefully, showing no rows but maintaining the column structure if it was previously defined
- What happens when payload.list contains items with inconsistent field structures? The table should display all unique fields found across all items as columns
- How does the system handle API errors? Error handling should display user-friendly messages and prevent the UI from breaking
- What happens when a module's i18n keys are missing? The system should fall back to displaying field names or keys directly
- How does the system handle very large payload.list arrays? The table should handle large datasets efficiently, potentially with pagination or virtualization if needed
- What happens when the JSON in payload or response is malformed? The JSON editor should display the raw string content and handle parsing errors gracefully

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: System MUST provide a reusable component or utility for audit log pages that can be used by all data modules (excluding rule management and system management)
- **FR-002**: System MUST support the API endpoint pattern `/edi/{endpoint}/audits` where `{endpoint}` is configurable per module
- **FR-003**: System MUST provide consistent search filters across all audit modules: user selection (via API), status selection, and time range picker
- **FR-004**: System MUST display consistent table columns across all audit modules: id, user_id, username, status, endpoint, payload, response, created_at, updated_at
- **FR-005**: System MUST support opening a drawer to view JSON content for both payload and response fields
- **FR-006**: System MUST dynamically generate table columns from `payload.list` array items when viewing payload JSON, extracting all unique fields found across all items
- **FR-007**: System MUST support slot-based customization for table cell content, allowing modules to override default cell rendering
- **FR-008**: System MUST use i18n translations for table column headers and form labels, with fallback to field names when translations are unavailable
- **FR-009**: System MUST handle pagination for audit record lists, supporting configurable page size
- **FR-010**: System MUST preserve existing functionality for all current audit modules during the refactoring
- **FR-011**: System MUST include code comments explaining the shared component structure, configuration options, and extension points for future modules
- **FR-012**: System MUST exclude rule management (`modification-rules`) and system management modules from this optimization

### Key Entities _(include if feature involves data)_

- **AuditRecord**: Represents a single audit log entry containing id, user_id, user object, status, endpoint, payload (JSON object with optional list field), response (JSON object), created_at, updated_at
- **ModuleConfiguration**: Configuration object for each audit module containing module identifier, API endpoint path, i18n key prefix, and optional customization options
- **SearchFilters**: Filter parameters for querying audit records: user_id (optional), status (optional), created_at_from (optional), created_at_to (optional), page (required), limit (required)

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: Code duplication across audit modules is reduced by at least 70% compared to the current implementation (measured by lines of code in view components)
- **SC-002**: Adding a new audit module requires no more than 10 lines of configuration code (excluding route configuration)
- **SC-003**: All existing audit modules continue to function identically after refactoring, with no regression in functionality or user experience
- **SC-004**: The dynamic table column generation for payload.list works correctly for all modules, displaying all relevant fields from the data structure
- **SC-005**: Code comments are added to all shared components and utilities, explaining their purpose, usage, and extension points
- **SC-006**: The JSON editor drawer opens and displays content correctly for both payload and response fields across all modules
- **SC-007**: Slot-based customization is functional, allowing modules to override table cell rendering when needed

## Assumptions

- All audit modules follow the same API response structure with `total` and `list` fields
- All audit modules use the same search filter parameters (user_id, status, created_at_from, created_at_to)
- All audit modules return audit records with the same field structure (id, user_id, user, status, endpoint, payload, response, created_at, updated_at)
- The only structural difference between modules' payload data is the content of `payload.list` array items
- i18n keys follow a consistent pattern: `{modulePrefix}.table.{fieldName}` and `{modulePrefix}.filters.{filterName}`
- Future new modules will follow the same API endpoint pattern `/edi/{endpoint}/audits`
- The JSON editor component already exists and supports displaying JSON content with optional table view for specific fields
- Rule management and system management modules are explicitly excluded from this optimization and will maintain their current implementation

## Dependencies

- Existing JSON editor component (`#/components/json-editor`) with support for table field display
- Existing form and table adapters (`#/adapter/form`, `#/adapter/vxe-table`)
- Existing API utilities for user selection (`getUsersApi`)
- Existing i18n system for translations
- Existing audit API functions for each module (these may be refactored to use a shared utility)

## Out of Scope

- Rule management module (`modification-rules`) - explicitly excluded
- System management modules (user management, role management, API management) - explicitly excluded
- Manual review pages (`/reviews` endpoints) - only audit log pages (`/audits`) are in scope
- Changes to API backend endpoints or response structures
- Changes to routing structure beyond what's needed for the shared component
- Performance optimizations beyond what's needed for the refactoring (e.g., advanced virtualization, caching strategies)
