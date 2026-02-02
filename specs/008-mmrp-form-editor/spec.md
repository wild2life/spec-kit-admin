# Feature Specification: Form-Based Editor for SupplierConMmrp Module

**Feature Branch**: `008-mmrp-form-editor`  
**Created**: 2025-01-24  
**Status**: Draft  
**Input**: User description: "针对supplierConMmrp这个模块，变更需求。因为这个模块有太多空白数据，直接在json编辑不友好，所以要改成表单编辑。"

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Edit SupplierConMmrp Review Data via Form (Priority: P1)

A reviewer needs to edit supplierConMmrp review data using a structured form interface instead of raw JSON editing. When clicking the "Edit" button on a pending review record, the system opens a drawer with a collapsible form containing all required fields organized into logical sections. The reviewer can fill in the form fields, and the system validates required fields and conditional requirements before allowing submission.

**Why this priority**: This is the core functionality that addresses the user pain point of editing JSON with many blank fields. Without this, users cannot efficiently edit supplierConMmrp review data.

**Independent Test**: Can be fully tested by opening the edit drawer for a pending review record, filling out the form fields, and verifying that the form displays correctly with proper validation. This delivers immediate value by providing a user-friendly editing interface.

**Acceptance Scenarios**:

1. **Given** a pending supplierConMmrp review record exists, **When** the user clicks the "Edit" button, **Then** a drawer opens displaying a collapsible form with all required fields organized into sections
2. **Given** the form is open, **When** the user fills in all required fields, **Then** the form validates successfully and allows submission
3. **Given** the form is open with feedbackResults set to "1" (异常), **When** the user attempts to submit without filling ventureType, ventureSpecific, or measures, **Then** the system displays validation errors for these conditionally required fields
4. **Given** the form is open with feedbackResults set to "0" (无异常), **When** the user submits the form, **Then** the system accepts the submission without requiring ventureType, ventureSpecific, or measures fields
5. **Given** the form contains existing data from original_payload, **When** the form opens, **Then** all existing field values are pre-populated in the appropriate form fields

---

### User Story 2 - View SupplierConMmrp Review Data (Priority: P2)

A reviewer needs to view supplierConMmrp review data. When clicking "View JSON" buttons for original_payload or modified_payload, the system continues to display the data in JSON format (read-only) for viewing purposes, maintaining backward compatibility with existing viewing workflows.

**Why this priority**: Viewing functionality should remain unchanged to maintain consistency with other modules and provide a way to inspect raw data when needed.

**Independent Test**: Can be fully tested by clicking "View JSON" buttons and verifying that JSON editor opens in read-only mode displaying the data correctly.

**Acceptance Scenarios**:

1. **Given** a review record exists, **When** the user clicks "View JSON" for original_payload, **Then** a drawer opens displaying the JSON data in read-only mode
2. **Given** a review record exists, **When** the user clicks "View JSON" for modified_payload, **Then** a drawer opens displaying the JSON data in read-only mode

---

### Edge Cases

- What happens when the original_payload data structure doesn't match the expected form structure?
- How does the system handle missing or null values in existing data when pre-populating the form?
- What happens when a user edits a record that becomes "approved" while they are editing it?
- How does the system handle invalid date formats in startMonth field?
- What happens when quantityMeet fields contain non-numeric values?
- How does the system handle very long text input in text fields (ventureSpecific, measures)?
- What happens when the form is submitted but the network request fails?

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: System MUST replace JSON editor with form-based editor when user clicks "Edit" button for supplierConMmrp module review records
- **FR-002**: System MUST display form in a drawer with collapsible sections containing all required fields
- **FR-003**: System MUST validate that supplierCode field is required and contains a string value
- **FR-004**: System MUST validate that releaseEdition field is required and contains a string value
- **FR-005**: System MUST validate that materialCode field is required and contains a string value
- **FR-006**: System MUST validate that plantId field is required and contains a string value
- **FR-007**: System MUST validate that feedbackResults field is required and contains either "0" or "1"
- **FR-008**: System MUST require ventureType field when feedbackResults is "1" (异常)
- **FR-009**: System MUST require ventureSpecific field when feedbackResults is "1" (异常)
- **FR-010**: System MUST require measures field when feedbackResults is "1" (异常)
- **FR-011**: System MUST validate that ventureType, when required, contains one of: "生产节拍不足", "人员不足", "原材料不足", "设备异常", "其他"
- **FR-012**: System MUST validate that startMonth field is required and matches format yyyy-MM (e.g., "2025-08")
- **FR-013**: System MUST validate that all quantityMeet fields (quantityMeet1 through quantityMeet12) are required and contain numeric values
- **FR-014**: System MUST pre-populate form fields with existing data from original_payload when editing an existing record
- **FR-015**: System MUST convert form data to JSON structure matching original_payload.data format before submission
- **FR-016**: System MUST maintain JSON editor view functionality for "View JSON" buttons (read-only mode)
- **FR-017**: System MUST disable edit functionality for records with status "approved"
- **FR-018**: System MUST display validation errors clearly when required fields are missing or invalid
- **FR-019**: System MUST handle conditional field requirements based on feedbackResults value dynamically
- **FR-020**: System MUST preserve all existing functionality for viewing original_payload and modified_payload as JSON

### Key Entities _(include if feature involves data)_

- **SupplierConMmrp Review Record**: Represents a review record containing original_payload and modified_payload. The original_payload contains a data array with supplier feedback information including supplier code, material code, plant ID, feedback results, risk information, and monthly quantity meet data.

- **Form Field Data**: Represents the structured form input containing supplierCode, releaseEdition, materialCode, plantId, feedbackResults, ventureType (conditional), ventureSpecific (conditional), measures (conditional), startMonth, and quantityMeet1-12 fields.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: Users can complete editing a supplierConMmrp review record using the form interface in under 3 minutes (compared to previous JSON editing which took longer due to blank fields)
- **SC-002**: 95% of users successfully submit a review record on first attempt without validation errors
- **SC-003**: Form validation prevents 100% of invalid submissions (missing required fields, invalid formats, conditional field violations)
- **SC-004**: Form interface reduces user-reported editing errors by 80% compared to JSON editing
- **SC-005**: Users can view existing data pre-populated in form fields with 100% accuracy (all existing values correctly displayed)
- **SC-006**: Conditional field requirements (ventureType, ventureSpecific, measures) are enforced correctly 100% of the time based on feedbackResults value

## Assumptions

- The form will be displayed in a drawer similar to the existing JSON editor drawer
- Form sections will be collapsible to improve organization and user experience
- The data structure in original_payload.data follows the expected format with all specified fields
- Other modules (non-supplierConMmrp) will continue using JSON editor as before
- The form submission will use the same API endpoint as current JSON-based submissions
- Date validation for startMonth will use standard date parsing and format validation
- Numeric validation for quantityMeet fields will accept integers and decimal numbers
- Text fields (ventureSpecific, measures) will have reasonable length limits to prevent abuse

## Dependencies

- Existing useAuditLog composable for drawer management and API integration
- Existing review submission API endpoint
- Form validation library or framework capabilities
- Date format validation utilities

## Out of Scope

- Changes to other modules' editing interfaces (only supplierConMmrp module is affected)
- Changes to viewing functionality (View JSON buttons remain unchanged)
- Changes to audit log viewing (audits page remains unchanged)
- Bulk editing capabilities
- Form field auto-completion or suggestions
- Offline editing support
- Form field history or undo functionality
