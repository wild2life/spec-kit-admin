# Feature Specification: Rule-Based Review System for Data Modules

**Feature Branch**: `006-rule-based-review-modules`  
**Created**: 2025-01-27  
**Status**: Draft  
**Input**: User description: "1.新增人员资质信息、附件类数据、供应商基础信息、过程控制项质量数据、排产数据、缺陷业务数据、采购订单风险确认数据模块。2.所有原有模块包括新增的以上模块去掉人工审查页面，菜单改为一级菜单，直接显示审查日志。3.人工审查改为按照规则审查，新增规则管理。页面仅对system_admin角色开放。允许system_admin用户创建、修改、删除规则。修改规则不允许修改端点字段。4. 具体的交互如下，所有模块搜索表单、表格字段、交互一致 - 搜索表单：用户（user_id）、提交状态（status）、时间范围（created_at_from、created_at_to）；- 表格字段：ID、用户名、状态、端点、请求数据、响应数据、创建时间、更新时间 - 表格点击请求数据列打开抽屉，显示JSON Editor和table两种格式。JSON Editor中显示payload字段，table字段为payload中的list。点击响应数据列打开抽屉，JSON Editor显示response字段。其中table字段对应的中文,原有模块保持不变，新增模块的中文待定，稍后我会提供。5.支持国际化，去掉无用的国际化字段。"

## User Scenarios & Testing _(mandatory)_

### User Story 1 - View Review Logs for All Data Modules (Priority: P1)

Users need to view and filter review logs (audit history) for all data modules, including both existing modules and 7 new modules. All modules should be accessible as first-level menu items that directly display review logs, eliminating the need for separate Manual Review pages. This provides a unified, streamlined interface for tracking all data submission activities across all business domains.

**Why this priority**: This is the foundation for the entire feature - users must be able to access and view review logs for all modules. It consolidates the interface by removing the two-level menu structure (Module/Review Log and Module/Manual Review) and replacing it with direct first-level menu access. This simplifies navigation and provides immediate access to audit history.

**Independent Test**: Can be fully tested by accessing any module's first-level menu item, viewing the review log table with all records, and applying filters (user, status, time range). Delivers value by providing unified access to all review logs across all modules.

**Acceptance Scenarios**:

1. **Given** a user accesses any data module's first-level menu item (existing or new), **When** the page loads, **Then** the system displays a review log table with all records for that module, showing ID, username, status, endpoint, request data, response data, create time, and update time
2. **Given** any review log page is displayed, **When** a user selects a user filter (user_id), **Then** the table updates to show only records associated with that user
3. **Given** any review log page is displayed, **When** a user selects a submission status filter (status), **Then** the table updates to show only records matching that status
4. **Given** any review log page is displayed, **When** a user selects a time range filter (created_at_from, created_at_to), **Then** the table updates to show only records within that time period
5. **Given** multiple filters are applied on any review log page, **When** the user views the table, **Then** the table shows only records matching all selected filter criteria
6. **Given** a user clicks on the request data column for any record, **When** the drawer opens, **Then** the system displays both JSON Editor format (showing payload field) and table format (showing list from payload), with table column headers in the appropriate language
7. **Given** a user clicks on the response data column for any record, **When** the drawer opens, **Then** the system displays JSON Editor format showing the response field
8. **Given** the user navigates between different module review log pages, **When** viewing each page, **Then** each module displays its own data with the same table structure, search form, and interaction patterns
9. **Given** any review log page is displayed, **When** a user changes the interface language, **Then** all labels, headers, status values, and table column headers are displayed in the selected language
10. **Given** a user accesses the menu, **When** viewing the menu structure, **Then** all data modules appear as first-level menu items (no nested sub-menus for Review Log or Manual Review)

---

### User Story 2 - Rule-Based Review System (Priority: P2)

The system needs to automatically review data submissions using configurable rules instead of requiring manual review. When data is submitted, the system applies matching rules based on endpoint to determine the submission status. This replaces the previous manual review workflow where users had to manually review and correct invalid data.

**Why this priority**: This is the core functionality change - replacing manual review with automated rule-based review. It eliminates the need for users to manually review each invalid record, improving efficiency and consistency. The rule-based system ensures consistent application of review criteria across all modules.

**Independent Test**: Can be fully tested by submitting data to any module endpoint and verifying that the system automatically applies matching rules to determine the submission status. Delivers value by automating the review process and reducing manual intervention.

**Acceptance Scenarios**:

1. **Given** a data submission is received for any module endpoint, **When** the system processes the submission, **Then** the system automatically applies matching rules based on the endpoint to determine the submission status
2. **Given** a rule exists for a specific endpoint, **When** data is submitted to that endpoint, **Then** the system evaluates the data against the rule criteria and sets the appropriate status
3. **Given** no rule exists for a specific endpoint, **When** data is submitted to that endpoint, **Then** the system handles the submission with a default status or behavior
4. **Given** multiple rules exist for the same endpoint, **When** data is submitted, **Then** the system applies all matching rules or the most specific rule according to the rule priority or matching logic
5. **Given** rule-based review is active, **When** users view review logs, **Then** the status field reflects the result of rule-based evaluation rather than manual review status

---

### User Story 3 - Rule Management for System Administrators (Priority: P2)

System administrators (users with system_admin role) need to create, modify, and delete review rules that control how data submissions are automatically reviewed. The rule management interface should only be accessible to system_admin users, ensuring that rule configuration is restricted to authorized personnel.

**Why this priority**: This enables system administrators to configure and maintain the rule-based review system. Without this capability, rules cannot be created or updated, making the rule-based review system non-functional. It's critical for the system to be configurable and maintainable.

**Independent Test**: Can be fully tested by logging in as a system_admin user, accessing the rule management page, creating a new rule, modifying an existing rule (without changing endpoint), and deleting a rule. Delivers value by allowing administrators to configure automated review behavior.

**Acceptance Scenarios**:

1. **Given** a user with system_admin role accesses the rule management page, **When** the page loads, **Then** the system displays a list of all existing review rules
2. **Given** a user without system_admin role attempts to access rule management, **When** they navigate to the rule management URL or menu, **Then** the system denies access and displays an appropriate error message
3. **Given** a system_admin user views the rule management page, **When** they click the create button, **Then** the system opens a form allowing them to create a new rule with all required fields including endpoint
4. **Given** a system_admin user creates a new rule, **When** they fill in all required fields and submit, **Then** the system saves the rule and it becomes active for future data submissions
5. **Given** a system_admin user views an existing rule, **When** they click the edit button, **Then** the system opens a form with the rule's current values, but the endpoint field is disabled or read-only
6. **Given** a system_admin user modifies a rule (excluding endpoint), **When** they save the changes, **Then** the system updates the rule and the changes take effect for future data submissions
7. **Given** a system_admin user attempts to modify the endpoint field of an existing rule, **When** they try to change it, **Then** the system prevents the change (field is disabled, read-only, or validation rejects the change)
8. **Given** a system_admin user views the rule list, **When** they click the delete button for a rule, **Then** the system prompts for confirmation and, upon confirmation, removes the rule
9. **Given** a rule is deleted, **When** new data is submitted to the endpoint that was covered by that rule, **Then** the system handles the submission without that rule (using default behavior or remaining rules)

---

### Edge Cases

- What happens when a data submission is received but no matching rule exists for the endpoint?
- How does the system handle rule conflicts when multiple rules match the same endpoint?
- What happens when a system_admin user deletes a rule that is currently being used to evaluate active submissions?
- How does the system handle rule evaluation errors (e.g., rule criteria references non-existent fields)?
- What happens when a user without system_admin role tries to access rule management via direct URL?
- How does the system handle concurrent rule modifications by multiple system_admin users?
- What happens when filter criteria return zero results for a specific module?
- How does the system handle invalid filter combinations (e.g., time range where end is before start)?
- What happens when the payload field does not contain a list structure for the table view?
- How does the system handle JSON parsing errors when displaying payload or response data in the drawer?
- What happens when a module's data structure differs significantly from the expected format?
- How does the system handle large payload or response data that may impact drawer rendering performance?
- What happens when internationalization keys are missing for new modules' table column headers?
- How does the system handle removal of unused internationalization fields that may still be referenced elsewhere?

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: System MUST provide 7 new data modules: Personnel Qualification Information (人员资质信息), Attachment Data (附件类数据), Supplier Basic Information (供应商基础信息), Process Control Quality Data (过程控制项质量数据), Production Scheduling Data (排产数据), Defect Business Data (缺陷业务数据), Purchase Order Risk Confirmation Data (采购订单风险确认数据)
- **FR-002**: System MUST remove Manual Review pages from all existing modules (Material Master Data and 8 modules from spec 005) and all 7 new modules
- **FR-003**: System MUST change menu structure for all data modules (existing and new) to first-level menu items that directly display review logs (no nested sub-menus)
- **FR-004**: System MUST provide a first-level menu item for each data module (existing and new) that displays the review log page for that module
- **FR-005**: System MUST display review log data in a table format with the following columns for all modules: ID, username, status, endpoint, request data, response data, create time, update time
- **FR-006**: System MUST provide a search form for all review log pages with the following filters: user (user_id), submission status (status), time range (created_at_from, created_at_to)
- **FR-007**: System MUST support filtering by user (user_id) for all review log pages across all modules
- **FR-008**: System MUST support filtering by submission status (status) for all review log pages across all modules
- **FR-009**: System MUST support filtering by time range (created_at_from, created_at_to) for all review log pages across all modules
- **FR-010**: System MUST allow multiple filters to be applied simultaneously (user, status, and time range) for all review log pages
- **FR-011**: System MUST update the table display when filters are applied or changed for all review log pages
- **FR-012**: System MUST open a drawer when a user clicks on the request data column for any record
- **FR-013**: System MUST display both JSON Editor format and table format in the request data drawer, with JSON Editor showing the payload field and table showing the list from payload
- **FR-014**: System MUST open a drawer when a user clicks on the response data column for any record
- **FR-015**: System MUST display JSON Editor format in the response data drawer, showing the response field
- **FR-016**: System MUST display table column headers in the appropriate language for existing modules (preserving current Chinese translations)
- **FR-017**: System MUST support internationalization for table column headers for new modules (translations to be provided later)
- **FR-018**: System MUST replace manual review workflow with rule-based review system that automatically evaluates data submissions
- **FR-019**: System MUST apply review rules based on endpoint matching when data is submitted
- **FR-020**: System MUST provide a rule management page that is only accessible to users with system_admin role
- **FR-021**: System MUST deny access to rule management page for users without system_admin role
- **FR-022**: System MUST allow system_admin users to create new review rules with all required fields including endpoint
- **FR-023**: System MUST allow system_admin users to modify existing review rules
- **FR-024**: System MUST prevent modification of the endpoint field when editing an existing rule (endpoint field must be disabled, read-only, or validation must reject changes)
- **FR-025**: System MUST allow system_admin users to delete review rules
- **FR-026**: System MUST support internationalization (i18n) for all user-facing text across all modules, including module names, menu labels, table headers, filter labels, status values, and error messages
- **FR-027**: System MUST display data in the user's selected language preference for all modules
- **FR-028**: System MUST remove unused internationalization fields from the codebase
- **FR-029**: System MUST handle API errors gracefully and display appropriate error messages to users for all modules
- **FR-030**: System MUST display loading indicators while fetching data for all review log pages
- **FR-031**: System MUST handle empty result sets when filters return no matching records
- **FR-032**: System MUST validate JSON format before displaying payload or response data in drawers
- **FR-033**: All modules (existing and new) MUST follow the same search form structure, table structure, and interaction patterns

### Key Entities _(include if feature involves data)_

- **Review Log Record**: Represents a single data submission record for any module. Key attributes include: record identifier (ID), username (of the user who submitted), submission status, endpoint (API endpoint where data was submitted), request data (payload), response data (response from the system), create time (timestamp when record was created), update time (timestamp when record was last updated)
- **Review Rule**: Represents a rule that automatically evaluates data submissions. Key attributes include: rule identifier, endpoint (the API endpoint this rule applies to - cannot be modified after creation), rule criteria/conditions (the logic used to evaluate submissions), rule actions (what status or behavior to apply when rule matches), creation timestamp, modification timestamp. Rules are created, modified, and deleted by system_admin users only
- **User**: Represents a system user who can view review logs. Key attributes include: user identifier (user_id), username. Users can filter review logs by user_id
- **Submission Status**: Represents the current state of a data submission record. Possible values are determined by the rule-based review system or default behavior. Status is set automatically by rules rather than manually
- **Filter Criteria**: Represents the combination of user selection (user_id), status selection, and time range (created_at_from, created_at_to) used to filter displayed review log records across all modules
- **Data Module**: Represents one of the data modules (existing: Material Master Data and 8 modules from spec 005; new: 7 modules listed in FR-001). Each module has its own endpoint and data structure but follows the same review log interface patterns
- **System Administrator**: Represents a user with system_admin role who has exclusive access to rule management functionality. Key capability: can create, modify (except endpoint), and delete review rules

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: Users can view all review log records for any module within 3 seconds of page load
- **SC-002**: Users can apply filters (user, status, time range) and see filtered results within 2 seconds for any module
- **SC-003**: Users can click on request data or response data columns and see the drawer open with data displayed within 1 second
- **SC-004**: System automatically applies rule-based review to 100% of data submissions matching configured rules
- **SC-005**: System administrators can create a new review rule and have it become active within 30 seconds
- **SC-006**: System administrators can modify an existing rule (excluding endpoint) and have changes take effect within 30 seconds
- **SC-007**: System prevents 100% of attempts to modify endpoint field in existing rules (field is disabled or validation rejects changes)
- **SC-008**: Users without system_admin role are denied access to rule management page 100% of the time (access control is enforced)
- **SC-009**: All user-facing text displays correctly in the selected language (100% of labels, headers, and status values are translated) for all modules
- **SC-010**: System handles up to 10,000 review log records in tables without performance degradation (pagination or virtualization may be used) for all modules
- **SC-011**: All modules (existing and new) follow the same interface patterns (100% consistency in search form, table structure, and interactions)
- **SC-012**: Unused internationalization fields are removed from the codebase (0 unused i18n keys remain after cleanup)
- **SC-013**: Menu structure shows all data modules as first-level menu items (no nested Review Log or Manual Review sub-menus exist)
- **SC-014**: Rule-based review system processes submissions and sets status automatically without requiring manual intervention (100% automation for submissions matching rules)

## Assumptions

- The 7 new data modules will have API endpoints following similar patterns to existing modules
- The data structure for each new module will include at minimum: id, user information, status, endpoint, payload (request data), response (response data), created_at, updated_at
- Rule-based review system will evaluate submissions based on endpoint matching and rule criteria
- Rules will be stored in a database or configuration system accessible to the application
- The endpoint field in rules is immutable after creation to maintain data integrity and prevent breaking changes to existing rule evaluations
- System_admin role is already defined in the user management system
- Internationalization infrastructure already exists in the system and supports multiple languages
- JSON Editor component already exists in the system and supports both JSON and table view modes
- Table/grid component (useVbenVxeGrid) already exists in the system
- Drawer component already exists in the system
- Existing modules' table column header translations in Chinese will be preserved
- New modules' table column header translations will be provided by the user at a later time
- The list structure within payload for table view is consistent across modules (payload.list or similar)
- Manual Review pages from existing modules can be safely removed without breaking other functionality
- Rule evaluation happens server-side when data is submitted, and the status is stored with the record

## Dependencies

- Existing Material Master Data module implementation (for reference and pattern consistency)
- Existing 8 data modules from spec 005 (for reference and to remove Manual Review pages)
- MES system API availability for all 7 new modules
- Rule management backend API (to be created or may already exist)
- Rule evaluation engine (to be created or may already exist)
- User management system for user filtering and role-based access control (system_admin role)
- Internationalization infrastructure (already exists in the system)
- JSON Editor component (already exists in the system)
- Table/grid component (useVbenVxeGrid - already exists in the system)
- Drawer component (already exists in the system)

## Out of Scope

- Creating new UI components (will reuse existing components from existing modules)
- Modifying the MES system or downstream systems
- Creating new authentication/authorization mechanisms (using existing system_admin role)
- Data migration or historical data import for new modules
- Real-time data synchronization (data is pulled on-demand)
- Bulk editing or batch operations on review logs
- Data export functionality from review logs
- Advanced analytics or reporting beyond basic filtering
- Custom validation rules specific to each module's business logic (handled by rule-based review system)
- Rule versioning or rule history/audit trail
- Rule testing or preview functionality before activation
- Complex rule composition or rule dependencies
- Rule priority or conflict resolution mechanisms beyond basic endpoint matching
- Manual override of rule-based review results
- Notification system for rule-based review outcomes
