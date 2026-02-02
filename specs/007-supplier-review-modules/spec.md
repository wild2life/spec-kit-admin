# Feature Specification: Supplier Review Modules

**Feature Branch**: `007-supplier-review-modules`  
**Created**: 2025-01-27  
**Updated**: 2025-01-27  
**Status**: Draft  
**Input**:

- Initial: "增加两个模块，endpoint分别是supplierConMmrp、supplierConDate。支持人工review进行修改。具体的交互同其余模块，在这个基础上需要支持payload.list的jsoneditor编辑和table逐行编辑，点击提交调用review接口"
- Additional: "为以下7个模块增加人工审查页面：产品一次合格率、工位一次合格率、来料检验数据、OEE达成率、M+6月物料需求计划、日物料需求计划、采购订单风险确认。展示需要人工审查的记录。表格和搜索表单同audits页面，表格操作栏增加编辑按钮，点击交互同View JSON，展示payload json和table形式，可以编辑内容后提交。"

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Review Log for Supplier Modules (Priority: P1)

Users need to view and filter the complete history of data submissions from MES (Manufacturing Execution System) for two new supplier-related modules (supplierConMmrp and supplierConDate) to track all review activities and submission statuses over time. This provides comprehensive visibility into supplier data processing activities.

**Why this priority**: This provides essential audit trail and visibility into supplier data activities. It's the foundation for understanding what supplier data has been processed and enables tracking of all submission history across both modules.

**Independent Test**: Can be fully tested by accessing either of the 2 module Review Log menus, viewing the data table, and applying filters. Delivers value by providing complete audit trail of supplier data submissions.

**Acceptance Scenarios**:

1. **Given** a user accesses the supplierConMmrp or supplierConDate Review Log menu, **When** the page loads, **Then** the system displays a table with all records pulled from MES for that module, including user, submission status, and timestamp information
2. **Given** any Review Log page is displayed, **When** a user selects a user filter, **Then** the table updates to show only records associated with that user
3. **Given** any Review Log page is displayed, **When** a user selects a submission status filter, **Then** the table updates to show only records matching that status
4. **Given** any Review Log page is displayed, **When** a user selects a time range filter, **Then** the table updates to show only records within that time period
5. **Given** multiple filters are applied on any Review Log page, **When** the user views the table, **Then** the table shows only records matching all selected filter criteria
6. **Given** any Review Log page is displayed, **When** a user changes the interface language, **Then** all labels, headers, and status values are displayed in the selected language
7. **Given** the user navigates between the two module Review Log pages, **When** viewing each page, **Then** each module displays its own data with the same table structure and filtering capabilities

---

### User Story 2 - Manual Review with Payload.list Editing (Priority: P2)

Users need to review and correct invalid supplier data from MES for supplierConMmrp and supplierConDate modules before pushing it to downstream systems. Users can edit the payload.list field using both JSON editor and table row-by-row editing modes, providing flexible editing options for different user preferences and data complexity levels.

**Why this priority**: This enables data quality assurance by allowing users to identify and fix invalid supplier data before it reaches downstream systems. The dual editing modes (JSON editor and table) provide flexibility for users with different technical skills and preferences, making data correction more accessible and efficient.

**Independent Test**: Can be fully tested by accessing either of the 2 module Manual Review menus, viewing invalid data records, editing payload.list using JSON editor or table view, and submitting corrected data. Delivers value by ensuring only valid supplier data reaches downstream systems.

---

### User Story 3 - Manual Review for Additional Supplier Modules (Priority: P2)

Users need to review and correct invalid supplier data from MES for 7 additional supplier-related modules (Product First Pass Rate, Station First Pass Rate, Incoming Inspection Data, OEE Achievement Rate, M+6 Month Material Requirement Plan, Daily Material Requirement Plan, Purchase Order Risk Confirmation) before pushing it to downstream systems. Users can edit the entire payload using JSON editor and table view modes (similar to "View JSON" interaction in audits pages), providing consistent editing experience across all supplier modules.

**Why this priority**: This extends manual review capabilities to additional supplier data modules, ensuring data quality across all supplier-related data processing workflows. The consistent editing interface (matching audits page "View JSON" interaction) provides a familiar user experience and reduces learning curve.

**Independent Test**: Can be fully tested by accessing any of the 7 module Manual Review menus, viewing records requiring manual review, editing payload using JSON editor or table view, and submitting corrected data. Delivers value by ensuring only valid supplier data reaches downstream systems across all supplier modules.

**Acceptance Scenarios**:

1. **Given** a user accesses any of the 7 module Manual Review menus (Product First Pass Rate, Station First Pass Rate, Incoming Inspection Data, OEE Achievement Rate, M+6 Month Material Requirement Plan, Daily Material Requirement Plan, Purchase Order Risk Confirmation), **When** the page loads, **Then** the system displays a table with records requiring manual review for that module, using the same table structure and search form as the corresponding audits page
2. **Given** any Manual Review page is displayed for the 7 additional modules, **When** a user selects a user filter, **Then** the table updates to show only records associated with that user
3. **Given** any Manual Review page is displayed for the 7 additional modules, **When** a user selects a submission status filter, **Then** the table updates to show only records matching that status
4. **Given** any Manual Review page is displayed for the 7 additional modules, **When** a user selects a time range filter, **Then** the table updates to show only records within that time period
5. **Given** a user views a record in any Manual Review page for the 7 additional modules, **When** the user clicks the Edit button in the operation column, **Then** the system opens a Drawer with editing capabilities (same interaction as "View JSON" in audits pages)
6. **Given** the Edit Drawer is open for the 7 additional modules, **When** the drawer opens, **Then** the system displays the payload content in both JSON editor view and table view (same as "View JSON" interaction)
7. **Given** the Edit Drawer is open for the 7 additional modules, **When** the record status is "approved", **Then** the Edit button is disabled and the user cannot edit the record
8. **Given** the Edit Drawer is open for a non-approved record in the 7 additional modules, **When** the user switches to JSON editor view, **Then** the system displays the payload content in a JSON editor allowing direct JSON editing
9. **Given** the Edit Drawer is open for a non-approved record in the 7 additional modules, **When** the user switches to table view, **Then** the system displays the payload content as a table (if payload contains array structure) or as JSON (if not array)
10. **Given** the table view is displayed for the 7 additional modules, **When** the payload contains an array field, **Then** the system displays the array as an editable table with rows and columns
11. **Given** the user has modified payload data in either JSON editor or table view for the 7 additional modules, **When** the user switches between views, **Then** the system synchronizes the changes between both views
12. **Given** a user has modified payload data in the Edit Drawer for the 7 additional modules, **When** the user clicks the submit button, **Then** the system calls the review submit API (`POST /submit-reviews/{id}`) with the entire modified payload object as the request body (the payload object itself, not wrapped in another object) and updates the record status
13. **Given** a user successfully submits corrected data for the 7 additional modules, **When** the submission completes, **Then** the system displays a success message, closes the drawer, and refreshes the table
14. **Given** any Manual Review page is displayed for the 7 additional modules, **When** a user changes the interface language, **Then** all labels, headers, and status values are displayed in the selected language
15. **Given** the user navigates between different module Manual Review pages for the 7 additional modules, **When** viewing each page, **Then** each module displays its own records requiring review with the same editing capabilities and table structure as audits pages

**Acceptance Scenarios**:

1. **Given** a user accesses the supplierConMmrp or supplierConDate Manual Review menu, **When** the page loads, **Then** the system displays a table with only invalid records that require manual correction for that module
2. **Given** any Manual Review page is displayed, **When** a user selects a user filter, **Then** the table updates to show only invalid records associated with that user
3. **Given** any Manual Review page is displayed, **When** a user selects a submission status filter, **Then** the table updates to show only invalid records matching that status
4. **Given** any Manual Review page is displayed, **When** a user selects a time range filter, **Then** the table updates to show only invalid records within that time period
5. **Given** a user views an invalid record in any Manual Review page, **When** the user clicks the Edit button, **Then** the system opens a Drawer with editing capabilities for the payload.list field
6. **Given** the Edit Drawer is open, **When** the record status is "approved", **Then** the Edit button is disabled and the user cannot edit the record
7. **Given** the Edit Drawer is open for a non-approved record, **When** the user switches to JSON editor view, **Then** the system displays the payload.list content in a JSON editor allowing direct JSON editing
8. **Given** the Edit Drawer is open for a non-approved record, **When** the user switches to table view, **Then** the system displays the payload.list content as an editable table with rows and columns
9. **Given** the table view is displayed, **When** the user edits a cell value in any row, **Then** the system allows the user to modify the cell content directly in the table
10. **Given** the table view is displayed, **When** the user adds a new row, **Then** the system allows the user to add a new row to the table with editable cells
11. **Given** the table view is displayed, **When** the user deletes a row, **Then** the system removes the row from the table
12. **Given** the user has modified data in either JSON editor or table view, **When** the user switches between views, **Then** the system synchronizes the changes between both views
13. **Given** a user has modified payload.list data in the Edit Drawer, **When** the user clicks the submit button, **Then** the system calls the review submit API (`POST /submit-reviews/{id}`) with the entire modified payload object as the request body (the payload object itself, not wrapped in another object) and updates the record status
14. **Given** a user successfully submits corrected data, **When** the submission completes, **Then** the system displays a success message, closes the drawer, and refreshes the table
15. **Given** any Manual Review page is displayed, **When** a user changes the interface language, **Then** all labels, headers, and status values are displayed in the selected language
16. **Given** the user navigates between the two module Manual Review pages, **When** viewing each page, **Then** each module displays its own invalid data with the same editing capabilities

---

### Edge Cases

- What happens when MES system is unavailable and data cannot be retrieved for one or both modules?
- How does the system handle large volumes of data (thousands of records) in tables?
- What happens when a user attempts to submit corrected data but the downstream system is unavailable?
- How does the system handle concurrent modifications to the same record by multiple users?
- What happens when filter criteria return zero results for a specific module?
- How does the system handle invalid filter combinations (e.g., time range where end is before start)?
- What happens when data is modified in MES after it has been displayed in the Review Log?
- How does the system handle partial data loads or network interruptions during data retrieval?
- What happens when a user tries to edit a record that becomes "approved" status between page load and edit attempt?
- How does the system handle JSON parsing errors when editing payload.list data in JSON editor?
- What happens when the submit API returns an error after user modifies data?
- How does the system handle payload.list that is not an array or is null/undefined?
- What happens when a user edits payload.list in table view but the data structure changes (e.g., new fields added)?
- How does the system synchronize changes between JSON editor and table view when data is invalid JSON?
- What happens when a user deletes all rows from payload.list in table view?
- How does the system handle very large payload.list arrays (hundreds or thousands of items) in table view?
- What happens when switching between JSON and table views if the JSON is not a valid array structure?
- What happens when MES system is unavailable and data cannot be retrieved for any of the 7 additional modules?
- How does the system handle payload structures that don't contain array fields for the 7 additional modules (table view may not be available)?
- What happens when a user attempts to edit payload in table view but the payload structure is not suitable for table display for the 7 additional modules?
- How does the system handle different payload structures across the 7 additional modules (some may have arrays, some may not)?
- What happens when the Edit Drawer is opened for the 7 additional modules but the payload structure is incompatible with table view?

## Requirements _(mandatory)_

### Functional Requirements

#### Core Modules (supplierConMmrp and supplierConDate)

- **FR-001**: System MUST provide two data module menu structures: supplierConMmrp and supplierConDate, each with two sub-menus: "Review Log" and "Manual Review"
- **FR-002**: System MUST provide a "supplierConMmrp / Review Log" menu item that displays all records retrieved from MES for the supplierConMmrp module
- **FR-003**: System MUST provide a "supplierConMmrp / Manual Review" menu item that displays only invalid records requiring manual correction for the supplierConMmrp module
- **FR-004**: System MUST provide a "supplierConDate / Review Log" menu item that displays all records retrieved from MES for the supplierConDate module
- **FR-005**: System MUST provide a "supplierConDate / Manual Review" menu item that displays only invalid records requiring manual correction for the supplierConDate module

#### Additional Modules (7 modules)

- **FR-040**: System MUST provide a "Product First Pass Rate / Manual Review" menu item that displays records requiring manual review for the supplierProFirstPassyield module
- **FR-041**: System MUST provide a "Station First Pass Rate / Manual Review" menu item that displays records requiring manual review for the supplierProStationFirstPassyield module
- **FR-042**: System MUST provide an "Incoming Inspection Data / Manual Review" menu item that displays records requiring manual review for the supplierProMaterialStock module
- **FR-043**: System MUST provide an "OEE Achievement Rate / Manual Review" menu item that displays records requiring manual review for the supplierProOeeAchievementRate module
- **FR-044**: System MUST provide an "M+6 Month Material Requirement Plan / Manual Review" menu item that displays records requiring manual review for the supplierConMmrp module (if not already covered by FR-003)
- **FR-045**: System MUST provide a "Daily Material Requirement Plan / Manual Review" menu item that displays records requiring manual review for the supplierConDate module (if not already covered by FR-005)
- **FR-046**: System MUST provide a "Purchase Order Risk Confirmation / Manual Review" menu item that displays records requiring manual review for the supplierConPo module
- **FR-047**: System MUST use the same table structure and search form in Manual Review pages as the corresponding audits pages for all 7 additional modules
- **FR-048**: System MUST add an Edit button in the operation column of the table for all 7 additional modules' Manual Review pages
- **FR-049**: System MUST open a Drawer with JsonEditor component when user clicks Edit button in Manual Review pages for the 7 additional modules (same interaction as "View JSON" in audits pages)
- **FR-050**: System MUST display payload content in both JSON editor view and table view in the Edit Drawer for the 7 additional modules (same as "View JSON" interaction)
- **FR-051**: System MUST allow users to edit payload content in JSON editor view for the 7 additional modules
- **FR-052**: System MUST allow users to edit payload content in table view (when payload contains array structure) for the 7 additional modules
- **FR-053**: System MUST synchronize changes between JSON editor view and table view when switching views for the 7 additional modules
- **FR-054**: System MUST call the review submit API (`POST /submit-reviews/{id}`) with the entire modified payload object as the request body when user clicks submit button in the Edit Drawer for the 7 additional modules
- **FR-055**: System MUST disable the Edit button for records with status "approved" in Manual Review pages for the 7 additional modules
- **FR-056**: System MUST prevent editing of records with status "approved" even if Edit button is somehow accessed for the 7 additional modules
- **FR-006**: System MUST retrieve data from MES system for display in both Review Log and Manual Review pages for both modules
- **FR-007**: System MUST display data in a table format showing all fields returned by the API for each module
- **FR-008**: System MUST support filtering by user (the user who submitted or is associated with the record) for both modules
- **FR-009**: System MUST support filtering by submission status (e.g., pending, approved, rejected, submitted) for both modules
- **FR-010**: System MUST support filtering by time range (start date/time and end date/time) for both modules
- **FR-011**: System MUST allow multiple filters to be applied simultaneously (user, status, and time) for both modules
- **FR-012**: System MUST update the table display when filters are applied or changed for both modules
- **FR-013**: System MUST allow users to modify invalid data fields in the Manual Review page for both modules
- **FR-014**: System MUST open a Drawer with editing capabilities when user clicks Edit button in Manual Review page
- **FR-015**: System MUST display the payload.list field content in the editing interface when editing a record
- **FR-016**: System MUST disable the Edit button for records with status "approved" in Manual Review pages
- **FR-017**: System MUST prevent editing of records with status "approved" even if Edit button is somehow accessed
- **FR-018**: System MUST provide a JSON editor view for editing payload.list content
- **FR-019**: System MUST provide a table view for editing payload.list content row-by-row
- **FR-020**: System MUST allow users to switch between JSON editor view and table view when editing payload.list
- **FR-021**: System MUST synchronize changes between JSON editor view and table view when switching views
- **FR-022**: System MUST allow users to edit cell values directly in table view
- **FR-023**: System MUST allow users to add new rows in table view
- **FR-024**: System MUST allow users to delete rows in table view
- **FR-025**: System MUST validate that payload.list is a valid array structure before allowing table view editing
- **FR-026**: System MUST handle cases where payload.list is null, undefined, or not an array
- **FR-027**: System MUST call the review submit API (`POST /submit-reviews/{id}`) with the entire modified payload object as the request body (the payload object itself, not wrapped in another object) when user clicks submit button in the Edit Drawer
- **FR-028**: System MUST update submission status after data is successfully submitted via the API
- **FR-029**: System MUST support internationalization (i18n) for all user-facing text across both modules, including module names, menu labels, table headers, filter labels, status values, and error messages
- **FR-030**: System MUST display data in the user's selected language preference for both modules
- **FR-031**: System MUST handle API errors gracefully and display appropriate error messages to users for both modules
- **FR-032**: System MUST display loading indicators while fetching data from MES for both modules
- **FR-033**: System MUST handle empty result sets when filters return no matching records for both modules
- **FR-034**: System MUST validate JSON format before submitting modified payload data
- **FR-035**: System MUST display success message after successful data submission
- **FR-036**: System MUST refresh the table after successful data submission
- **FR-037**: System MUST close the Edit Drawer after successful data submission
- **FR-038**: Both core modules (supplierConMmrp and supplierConDate) MUST follow the same menu structure, table structure, and interaction patterns as other existing data modules
- **FR-039**: System MUST use the shared submit review API endpoint (`POST /submit-reviews/{id}`) for both core modules, where `{id}` is the review record ID and the request body is the entire modified payload object (the payload object itself, not wrapped in another object)
- **FR-057**: All 7 additional modules MUST follow the same menu structure, table structure, and interaction patterns as audits pages
- **FR-058**: System MUST use the shared submit review API endpoint (`POST /submit-reviews/{id}`) for all 7 additional modules, where `{id}` is the review record ID and the request body is the entire modified payload object (the payload object itself, not wrapped in another object)
- **FR-059**: System MUST support internationalization (i18n) for all user-facing text across all 7 additional modules, including module names, menu labels, table headers, filter labels, status values, and error messages
- **FR-060**: System MUST display data in the user's selected language preference for all 7 additional modules
- **FR-061**: System MUST handle API errors gracefully and display appropriate error messages to users for all 7 additional modules
- **FR-062**: System MUST display loading indicators while fetching data from MES for all 7 additional modules
- **FR-063**: System MUST handle empty result sets when filters return no matching records for all 7 additional modules
- **FR-064**: System MUST validate JSON format before submitting modified payload data for all 7 additional modules
- **FR-065**: System MUST display success message after successful data submission for all 7 additional modules
- **FR-066**: System MUST refresh the table after successful data submission for all 7 additional modules
- **FR-067**: System MUST close the Edit Drawer after successful data submission for all 7 additional modules

### Key Entities _(include if feature involves data)_

- **Supplier Review Record**: Represents a single data entry from MES for supplierConMmrp, supplierConDate, or any of the 7 additional modules. Key attributes include: record identifier, module-specific data properties/attributes, user who submitted/created it, submission timestamp, submission status, validation status (valid/invalid), original_payload (original data from MES), modified_payload (user-modified data), and any correction history
- **Payload.list**: Represents an array field within the payload object that contains a list of items (for supplierConMmrp and supplierConDate modules). This field can be edited using both JSON editor (for direct JSON manipulation) and table view (for row-by-row editing). Each item in the list is a row in the table view
- **Payload**: Represents the entire payload object for all modules. For the 7 additional modules, the entire payload can be edited using JSON editor and table view (when payload contains array structure)
- **User**: Represents a system user who can view, filter, and modify data across all modules. Key attributes include: user identifier and user name
- **Submission Status**: Represents the current state of a data record in the workflow. Possible values include: pending, approved, rejected, submitted, corrected. Records with "approved" status cannot be edited
- **Filter Criteria**: Represents the combination of user selection, status selection, and time range used to filter displayed records across all modules
- **Editing View Mode**: Represents the current editing interface mode when editing payload or payload.list. Possible values: "json" (JSON editor view) or "table" (table row-by-row view). Changes in one view must be synchronized to the other view

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: Users can access Review Log pages for both supplierConMmrp and supplierConDate modules and view all submission records within 2 seconds of page load
- **SC-002**: Users can filter Review Log records by user, status, and time range, with filter results displayed within 1 second of filter application
- **SC-003**: Users can access Manual Review pages for both modules and view invalid records requiring correction within 2 seconds of page load
- **SC-004**: Users can open the Edit Drawer and view payload.list content in either JSON editor or table view within 1 second of clicking Edit button
- **SC-005**: Users can successfully edit payload.list using JSON editor view and submit changes with 95% success rate on first attempt
- **SC-006**: Users can successfully edit payload.list using table view (add, edit, delete rows) and submit changes with 95% success rate on first attempt
- **SC-007**: Changes made in JSON editor view are correctly synchronized to table view when switching views (100% accuracy)
- **SC-008**: Changes made in table view are correctly synchronized to JSON editor view when switching views (100% accuracy)
- **SC-009**: Users can submit modified payload data and receive confirmation within 3 seconds of clicking submit button
- **SC-010**: System handles payload.list arrays with up to 1000 items in table view without performance degradation (table remains responsive)
- **SC-011**: 90% of users successfully complete payload.list editing and submission on first attempt without errors
- **SC-012**: System displays appropriate error messages for invalid JSON or data structure issues within 1 second of error detection
- **SC-013**: Both core modules (supplierConMmrp and supplierConDate) support full internationalization with all user-facing text displayed in user's selected language
- **SC-014**: System prevents editing of approved records with 100% accuracy (no approved records can be modified) across all modules
- **SC-015**: Users can access Manual Review pages for all 7 additional modules and view records requiring review within 2 seconds of page load
- **SC-016**: Users can filter Manual Review records by user, status, and time range for all 7 additional modules, with filter results displayed within 1 second of filter application
- **SC-017**: Users can open the Edit Drawer and view payload content in either JSON editor or table view for all 7 additional modules within 1 second of clicking Edit button
- **SC-018**: Users can successfully edit payload using JSON editor view and submit changes for all 7 additional modules with 95% success rate on first attempt
- **SC-019**: Users can successfully edit payload using table view (when applicable) and submit changes for all 7 additional modules with 95% success rate on first attempt
- **SC-020**: Changes made in JSON editor view are correctly synchronized to table view when switching views for all 7 additional modules (100% accuracy)
- **SC-021**: Changes made in table view are correctly synchronized to JSON editor view when switching views for all 7 additional modules (100% accuracy)
- **SC-022**: Users can submit modified payload data for all 7 additional modules and receive confirmation within 3 seconds of clicking submit button
- **SC-023**: All 7 additional modules support full internationalization with all user-facing text displayed in user's selected language

## Assumptions

### Core Modules (supplierConMmrp and supplierConDate)

- The payload.list field exists in the payload object for both supplierConMmrp and supplierConDate modules
- The payload.list field is expected to be an array structure containing objects or primitive values
- The MES system provides API endpoints following the same pattern as other modules: `/edi/supplierConMmrp/audits`, `/edi/supplierConMmrp/reviews`, `/edi/supplierConDate/audits`, `/edi/supplierConDate/reviews`
- The table view for payload.list will auto-generate columns based on the structure of the first item in the array
- The system will handle cases where payload.list is empty array, null, or undefined gracefully

### Additional Modules (7 modules)

- The MES system provides API endpoints following the same pattern as other modules:
  - Product First Pass Rate: `/edi/supplierProFirstPassyield/reviews`
  - Station First Pass Rate: `/edi/supplierProStationFirstPassyield/reviews`
  - Incoming Inspection Data: `/edi/supplierProMaterialStock/reviews`
  - OEE Achievement Rate: `/edi/supplierProOeeAchievementRate/reviews`
  - M+6 Month Material Requirement Plan: `/edi/supplierConMmrp/reviews` (same as core module)
  - Daily Material Requirement Plan: `/edi/supplierConDate/reviews` (same as core module)
  - Purchase Order Risk Confirmation: `/edi/supplierConPo/reviews`
- The payload structure for the 7 additional modules may vary, and the system will handle both array-based payloads (displayed as table) and object-based payloads (displayed as JSON)
- The table view for payload will auto-generate columns based on the structure of the first item in the array (when payload contains array structure)

### Shared Assumptions

- The shared submit review API endpoint (`POST /submit-reviews/{id}`) accepts the entire modified payload object as the request body for all modules, where `{id}` is the review record ID. The request body is the payload object itself, not wrapped in a container object (e.g., the request body is the payload object directly, not `{ payload: <object> }`)
- Users have appropriate permissions to access and edit supplier data (same permission model as other modules)
- Users may prefer either JSON editor or table view based on their technical skills and data complexity
- All modules follow the same data structure patterns and interaction flows as existing modules (spec 005-additional-data-modules)
- The Manual Review pages for the 7 additional modules use the same table structure and search form as their corresponding audits pages
- The Edit Drawer interaction for the 7 additional modules matches the "View JSON" interaction in audits pages (using JsonEditor component with JSON and table view support)
