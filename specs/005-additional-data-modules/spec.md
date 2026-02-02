# Feature Specification: Additional MES Data Modules

**Feature Branch**: `005-additional-data-modules`  
**Created**: 2024-12-19  
**Status**: Draft  
**Input**: User description: "还有8个数据模块，菜单结构跟交互物料主数据一样。可以参考现有的物料主数据模块"

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Review Log for All Data Modules (Priority: P1)

Users need to view and filter the complete history of data submissions from MES (Manufacturing Execution System) across 8 different data modules to track all review activities and submission statuses over time. This provides comprehensive visibility into all data processing activities across different business domains.

**Why this priority**: This provides essential audit trail and visibility into all data activities across multiple business domains (BOM, inspection, process routes, quality metrics, OEE, equipment, etc.). It's the foundation for understanding what data has been processed across all modules.

**Independent Test**: Can be fully tested by accessing any of the 8 module Review Log menus, viewing the data table, and applying filters. Delivers value by providing complete audit trail of data submissions across all business domains.

**Acceptance Scenarios**:

1. **Given** a user accesses any of the 8 data module Review Log menus (BOM Master Data, Incoming Inspection Data, Process Route, Station First Pass Rate, OEE Time Details, Process Equipment, Product First Pass Rate, OEE Achievement Rate), **When** the page loads, **Then** the system displays a table with all records pulled from MES for that module, including user, submission status, and timestamp information
2. **Given** any Review Log page is displayed, **When** a user selects a user filter, **Then** the table updates to show only records associated with that user
3. **Given** any Review Log page is displayed, **When** a user selects a submission status filter, **Then** the table updates to show only records matching that status
4. **Given** any Review Log page is displayed, **When** a user selects a time range filter, **Then** the table updates to show only records within that time period
5. **Given** multiple filters are applied on any Review Log page, **When** the user views the table, **Then** the table shows only records matching all selected filter criteria
6. **Given** any Review Log page is displayed, **When** a user changes the interface language, **Then** all labels, headers, and status values are displayed in the selected language
7. **Given** the user navigates between different module Review Log pages, **When** viewing each page, **Then** each module displays its own data with the same table structure and filtering capabilities

---

### User Story 2 - Manual Review for All Data Modules (Priority: P2)

Users need to review and correct invalid data from MES across 8 different data modules before pushing it to downstream systems. This allows quality control and data validation before downstream processing across all business domains.

**Why this priority**: This enables data quality assurance by allowing users to identify and fix invalid data before it reaches downstream systems. It prevents propagation of errors and ensures data integrity across all 8 business domains. Critical for maintaining data quality across the entire manufacturing data ecosystem.

**Independent Test**: Can be fully tested by accessing any of the 8 module Manual Review menus, viewing invalid data records, modifying data fields, and submitting corrected data. Delivers value by ensuring only valid data reaches downstream systems across all modules.

**Acceptance Scenarios**:

1. **Given** a user accesses any of the 8 data module Manual Review menus, **When** the page loads, **Then** the system displays a table with only invalid records that require manual correction for that module
2. **Given** any Manual Review page is displayed, **When** a user selects a user filter, **Then** the table updates to show only invalid records associated with that user
3. **Given** any Manual Review page is displayed, **When** a user selects a submission status filter, **Then** the table updates to show only invalid records matching that status
4. **Given** any Manual Review page is displayed, **When** a user selects a time range filter, **Then** the table updates to show only invalid records within that time period
5. **Given** a user views an invalid record in any Manual Review page, **When** the user clicks the Edit button, **Then** the system opens a Drawer with a JSON editor displaying the original_payload field
6. **Given** the Edit Drawer is open, **When** the record status is "approved", **Then** the Edit button is disabled and the user cannot edit the record
7. **Given** the Edit Drawer is open for a non-approved record, **When** the user modifies the JSON content in the editor, **Then** the system allows the user to edit the content
8. **Given** a user has modified data in the Edit Drawer, **When** the user clicks the confirm/submit button, **Then** the system calls the submit API with the modified payload and updates the record status
9. **Given** a user successfully submits corrected data, **When** the submission completes, **Then** the system displays a success message, closes the drawer, and refreshes the table
10. **Given** any Manual Review page is displayed, **When** a user changes the interface language, **Then** all labels, headers, and status values are displayed in the selected language
11. **Given** the user navigates between different module Manual Review pages, **When** viewing each page, **Then** each module displays its own invalid data with the same editing capabilities

---

### Edge Cases

- What happens when MES system is unavailable and data cannot be retrieved for one or more modules?
- How does the system handle large volumes of data (thousands of records) in tables across multiple modules?
- What happens when a user attempts to submit corrected data but the downstream system is unavailable?
- How does the system handle concurrent modifications to the same record by multiple users across different modules?
- What happens when filter criteria return zero results for a specific module?
- How does the system handle invalid filter combinations (e.g., time range where end is before start)?
- What happens when data is modified in MES after it has been displayed in the Review Log?
- How does the system handle partial data loads or network interruptions during data retrieval?
- What happens when a user tries to edit a record that becomes "approved" status between page load and edit attempt?
- How does the system handle JSON parsing errors when editing payload data?
- What happens when the submit API returns an error after user modifies data?
- How does the system handle modules with different data structures or field requirements?

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: System MUST provide 8 data module menu structures, each with two sub-menus: "Review Log" and "Manual Review"
- **FR-002**: The 8 modules MUST be: BOM Master Data (BOM主数据), Incoming Inspection Data (来料检验数据), Process Route (工艺路线), Station First Pass Rate (工位一次合格率), OEE Time Details (OEE时间明细), Process Equipment (工艺装备), Product First Pass Rate (产品一次合格率), OEE Achievement Rate (OEE达成率)
- **FR-003**: System MUST provide a "Module Name / Review Log" menu item for each of the 8 modules that displays all records retrieved from MES for that module
- **FR-004**: System MUST provide a "Module Name / Manual Review" menu item for each of the 8 modules that displays only invalid records requiring manual correction for that module
- **FR-005**: System MUST retrieve data from MES system for display in both Review Log and Manual Review pages for all 8 modules
- **FR-006**: System MUST display data in a table format showing all fields returned by the API for each module
- **FR-007**: System MUST support filtering by user (the user who submitted or is associated with the record) for all 8 modules
- **FR-008**: System MUST support filtering by submission status (e.g., pending, approved, rejected, submitted) for all 8 modules
- **FR-009**: System MUST support filtering by time range (start date/time and end date/time) for all 8 modules
- **FR-010**: System MUST allow multiple filters to be applied simultaneously (user, status, and time) for all 8 modules
- **FR-011**: System MUST update the table display when filters are applied or changed for all 8 modules
- **FR-012**: System MUST allow users to modify invalid data fields in the Manual Review page for all 8 modules
- **FR-013**: System MUST open a Drawer with JSON editor when user clicks Edit button in Manual Review page
- **FR-014**: System MUST display the original_payload field content in the JSON editor when editing a record
- **FR-015**: System MUST disable the Edit button for records with status "approved" in Manual Review pages
- **FR-016**: System MUST prevent editing of records with status "approved" even if Edit button is somehow accessed
- **FR-017**: System MUST allow users to edit JSON content in the editor for non-approved records
- **FR-018**: System MUST call the submit API with the modified payload when user confirms submission in the Edit Drawer
- **FR-019**: System MUST update submission status after data is successfully submitted via the API
- **FR-020**: System MUST support internationalization (i18n) for all user-facing text across all 8 modules, including module names, menu labels, table headers, filter labels, status values, and error messages
- **FR-021**: System MUST display data in the user's selected language preference for all 8 modules
- **FR-022**: System MUST handle API errors gracefully and display appropriate error messages to users for all 8 modules
- **FR-023**: System MUST display loading indicators while fetching data from MES for all 8 modules
- **FR-024**: System MUST handle empty result sets when filters return no matching records for all 8 modules
- **FR-025**: System MUST validate JSON format before submitting modified payload data
- **FR-026**: System MUST display success message after successful data submission
- **FR-027**: System MUST refresh the table after successful data submission
- **FR-028**: System MUST close the Edit Drawer after successful data submission
- **FR-029**: All 8 modules MUST follow the same menu structure, table structure, and interaction patterns as the Material Master Data module

### Key Entities _(include if feature involves data)_

- **Data Module Record**: Represents a single data entry from MES for any of the 8 modules. Key attributes include: record identifier, module-specific data properties/attributes, user who submitted/created it, submission timestamp, submission status, validation status (valid/invalid), original_payload (original data from MES), modified_payload (user-modified data), and any correction history
- **User**: Represents a system user who can view, filter, and modify data across all 8 modules. Key attributes include: user identifier and user name
- **Submission Status**: Represents the current state of a data record in the workflow. Possible values include: pending, approved, rejected, submitted, corrected. Records with "approved" status cannot be edited
- **Filter Criteria**: Represents the combination of user selection, status selection, and time range used to filter displayed records across all 8 modules
- **Data Module**: Represents one of the 8 business domain modules: BOM Master Data, Incoming Inspection Data, Process Route, Station First Pass Rate, OEE Time Details, Process Equipment, Product First Pass Rate, OEE Achievement Rate. Each module has its own data structure but follows the same interaction patterns

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: Users can view all data records from MES in any of the 8 module Review Log pages within 3 seconds of page load
- **SC-002**: Users can apply filters (user, status, time) and see filtered results within 2 seconds for any of the 8 modules
- **SC-003**: Users can view invalid records requiring manual review in any of the 8 module Manual Review pages within 3 seconds of page load
- **SC-004**: Users can successfully correct and submit invalid data via the submit API with 95% success rate (accounting for system availability) across all 8 modules
- **SC-005**: All user-facing text displays correctly in the selected language (100% of labels, headers, and status values are translated) for all 8 modules
- **SC-006**: System handles up to 10,000 records in tables without performance degradation (pagination or virtualization may be used) for all 8 modules
- **SC-007**: Users can complete the manual review and correction workflow for a single record in under 2 minutes across any of the 8 modules
- **SC-008**: Filter combinations return accurate results matching all selected criteria (100% accuracy) for all 8 modules
- **SC-009**: Records with "approved" status are correctly identified and prevented from editing (100% accuracy) across all 8 modules
- **SC-010**: JSON validation catches invalid JSON format before submission (100% of invalid JSON is caught) across all 8 modules
- **SC-011**: All 8 modules follow the same interaction patterns and menu structure as Material Master Data module (100% consistency)

## Assumptions

- Each of the 8 modules will have its own API endpoints following similar patterns to Material Master Data module
- The data structure for each module may vary, but all will include at minimum: id, user information, status, original_payload, modified_payload, timestamps
- The submit API endpoint pattern will be similar across all modules (POST /api/v1/edi/submit-[module-name]/:review_id)
- All 8 modules will use the same authentication and authorization mechanisms
- The MES system provides data in a consistent format across all modules
- Users have appropriate permissions to view and edit data across all 8 modules
- The downstream system (similar to Chery for Material Master Data) can receive submitted data from all 8 modules
- Internationalization will support at minimum Chinese (zh-CN) and English (en-US) languages
- The table structure and fields will be similar across all 8 modules, with module-specific data contained within the payload fields
- The status values and workflow states are consistent across all 8 modules

## Dependencies

- Material Master Data module implementation (for reference and pattern consistency)
- MES system API availability and documentation for all 8 modules
- Downstream system API availability for receiving submitted data from all 8 modules
- User management system for user filtering
- Internationalization infrastructure (already exists in the system)
- JSON editor component (already exists in the system)
- Table/grid component (useVbenVxeGrid - already exists in the system)

## Out of Scope

- Creating new UI components (will reuse existing components from Material Master Data module)
- Modifying the MES system or downstream systems
- Creating new authentication/authorization mechanisms
- Data migration or historical data import
- Real-time data synchronization (data is pulled on-demand)
- Bulk editing or batch operations
- Data export functionality
- Advanced analytics or reporting beyond basic filtering
- Custom validation rules specific to each module's business logic (validation is handled by MES/downstream systems)
