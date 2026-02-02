<!--
Sync Impact Report:
Version change: 0.0.0 → 1.0.0 (Initial constitution creation)
Modified principles: N/A (new file)
Added sections:
  - Core Principles (5 principles)
  - Technology Stack Requirements
  - Directory Structure Requirements
  - Development Workflow & Quality Gates
  - Governance
Templates requiring updates:
  ✅ plan-template.md - Constitution Check section references principles
  ✅ spec-template.md - No changes needed (generic template)
  ✅ tasks-template.md - No changes needed (generic template)
  ✅ checklist-template.md - No changes needed (generic template)
Follow-up TODOs: None
-->

# EDI Web Application Constitution

## Core Principles

### I. Code Quality & Style Consistency (NON-NEGOTIABLE)

All business code in `apps/web-antd` MUST strictly adhere to the code style and patterns demonstrated in the `playground/` directory. This includes:

- **Composition API**: All components MUST use Vue 3 Composition API with `<script setup>` syntax
- **TypeScript**: All code MUST be fully typed with TypeScript; no `any` types without explicit justification
- **Code Style**: Follow the exact formatting, naming conventions, and structural patterns found in playground examples
- **Linting**: All code MUST pass linting rules defined in `internal/` without exceptions
- **Rationale**: Consistency with the template ensures maintainability, reduces cognitive load, and prevents style drift

### II. Testing Standards

All features MUST include appropriate test coverage:

- **Unit Tests**: Critical business logic and composables MUST have unit tests
- **Component Tests**: Complex UI components MUST have component tests verifying behavior
- **Integration Tests**: User flows and feature integrations MUST be tested end-to-end
- **Test Quality**: Tests MUST be meaningful, maintainable, and follow the testing patterns established in the template
- **Test-First**: For new features, write tests before implementation when possible (TDD preferred)
- **Rationale**: Comprehensive testing ensures reliability, prevents regressions, and enables confident refactoring

### III. User Experience Consistency

All user-facing features MUST maintain consistent UX patterns:

- **Component Library**: MUST use ant-design-vue components as the foundation for all UI elements
- **Vben Components**: MUST prefer built-in Vben components (VbenModal, VbenDrawer, VbenForm) over custom implementations
- **Styling**: MUST use TailwindCSS for all styling, following the configuration in `internal/tailwind-config`
- **Design System**: MUST follow the design patterns, spacing, colors, and typography established in the template
- **Accessibility**: MUST maintain WCAG compliance standards for all interactive elements
- **Responsive Design**: MUST ensure all features work across all supported breakpoints
- **Rationale**: Consistent UX reduces user learning curve, improves usability, and maintains professional appearance

### IV. Performance Requirements

All code MUST meet performance standards:

- **Bundle Size**: New dependencies MUST be justified; avoid unnecessary large libraries
- **Render Performance**: Components MUST avoid unnecessary re-renders; use Vue 3 reactivity efficiently
- **Loading Performance**: Initial page load MUST remain under acceptable thresholds; lazy load routes and heavy components
- **Runtime Performance**: User interactions MUST feel responsive (<100ms for immediate feedback, <1s for complex operations)
- **Memory Management**: MUST properly clean up subscriptions, event listeners, and reactive effects
- **Rationale**: Performance directly impacts user satisfaction and business metrics

### V. Component Usage & Patterns

Specific component and pattern requirements:

- **Table Implementation**: MUST use `useVbenVxeGrid` composable for all table implementations (reference: `playground/src/views/examples/vxe-table/form.vue`)
- **Modal/Drawer**: MUST use VbenModal and VbenDrawer components instead of creating custom modal/drawer implementations
- **Form Handling**: MUST use VbenForm component for all form implementations
- **Composables**: MUST leverage existing Vben composables before creating new ones; check playground for available patterns
- **File Organization**: MUST follow the directory structure patterns shown in playground examples
- **Rationale**: Using established patterns reduces bugs, improves maintainability, and ensures feature parity with template updates

## Technology Stack Requirements

The following technology stack is MANDATORY and MUST NOT be changed without explicit approval:

- **Framework**: Vue 3 with Composition API
- **UI Library**: ant-design-vue
- **Styling**: TailwindCSS (configuration in `internal/tailwind-config`)
- **Language**: TypeScript (strict mode)
- **Build Tool**: As configured in the vue-vben-admin template
- **Linting/Formatting**: Rules defined in `internal/` directory

## Directory Structure Requirements

The following directory structure MUST be respected:

- **Business Code**: `apps/web-antd/` - All application business logic and components
- **Mock Service**: `apps/backend-mock/` - Mock API services for development
- **Configuration**: `internal/` - Lint rules, TailwindCSS config, TypeScript config
- **Documentation**: `docs/` - Project documentation
- **Examples**: `playground/` - Reference implementations and code style examples

**CRITICAL**: Only files in `apps/` directory may be modified for business requirements. Configuration in `internal/` may only be modified with explicit approval and justification.

## Development Workflow & Quality Gates

### Code Review Requirements

- All code MUST be reviewed for compliance with this constitution
- Reviewers MUST verify:
  - Code style matches playground examples
  - Appropriate test coverage exists
  - Vben components are used where applicable
  - Performance considerations are addressed
  - TypeScript types are complete and correct

### Quality Gates

Before any code can be merged:

1. **Linting**: MUST pass all linting rules without warnings
2. **Type Checking**: MUST pass TypeScript compilation without errors
3. **Tests**: All tests MUST pass; new features MUST include tests
4. **Style Check**: Code MUST match playground style patterns (manual review)
5. **Component Usage**: MUST use Vben components where applicable (manual review)
6. **Performance**: MUST not introduce performance regressions (manual review)

### Documentation Requirements

- Complex features MUST include inline documentation
- API changes MUST be documented in `docs/`
- New patterns or conventions MUST be documented and added to playground if reusable

## Governance

This constitution supersedes all other coding practices and style guides. All development work MUST comply with these principles.

### Amendment Procedure

- Amendments require documentation of the rationale
- Amendments must be approved through the established review process
- Version number MUST be incremented according to semantic versioning:
  - **MAJOR**: Backward incompatible changes to principles or requirements
  - **MINOR**: New principles or significant additions to existing principles
  - **PATCH**: Clarifications, typo fixes, or minor refinements

### Compliance Review

- All pull requests MUST verify compliance with this constitution
- Regular audits SHOULD be conducted to ensure ongoing compliance
- Violations MUST be addressed before code can be merged
- Complexity or deviations from principles MUST be explicitly justified in code comments or documentation

### Version History

**Version**: 1.0.0 | **Ratified**: 2024-12-04 | **Last Amended**: 2024-12-04
