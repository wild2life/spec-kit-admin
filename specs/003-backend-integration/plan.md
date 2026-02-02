# Implementation Plan: Backend Service Integration

**Branch**: `003-backend-integration` | **Date**: 2024-12-04 | **Spec**: [spec.md](./spec.md) **Input**: Feature specification from `/specs/003-backend-integration/spec.md`

## Summary

This feature configures the application to connect to the real backend service at `https://edi.imotion.ai` and disables the mock service. The implementation involves:

1. **Environment Configuration**: Configure `VITE_NITRO_MOCK=false` to disable mock service
2. **Vite Proxy Configuration**: Update proxy target to `https://edi.imotion.ai` without path rewriting (preserving `/api/v1` prefix)
3. **API URL Configuration**: Set `VITE_GLOB_API_URL=/api/v1` (relative path) for API requests
4. **Verification**: Ensure all API requests route to the real backend service

The technical approach uses environment variables for configuration and Vite proxy for development server routing, maintaining backward compatibility with mock service when needed.

## Technical Context

**Language/Version**: TypeScript 5.x, Vue 3.x  
**Primary Dependencies**: Vite, Vue 3 Composition API, Nitro (for mock service), @vben/request  
**Storage**: Environment variables (`.env.development`, `.env.production`)  
**Testing**: Manual verification, network inspection tools  
**Target Platform**: Web browser (development and production environments)  
**Project Type**: Web application (Vue 3 SPA)  
**Performance Goals**:

- Configuration changes take effect within 30 seconds (restart time)
- API requests maintain same performance characteristics as mock service
- No additional latency from proxy routing

**Constraints**:

- **CRITICAL**: Only files in `apps/*` directory may be modified for business requirements
- Must maintain ability to re-enable mock service for development
- Must support different configurations for different environments
- Must preserve existing `.env` file fields (e.g., `VITE_DEVTOOLS`)
- Must preserve existing API request format and structure
- Vite proxy configuration must handle `/api/v1` prefix correctly (no rewrite needed)
- `VITE_GLOB_API_URL` uses relative path `/api/v1` (not absolute URL)

**Scale/Scope**:

- Single configuration change affecting API routing
- One environment variable change (`VITE_NITRO_MOCK`)
- One Vite proxy configuration update
- One API URL environment variable configuration (`VITE_GLOB_API_URL=/api/v1`)

## Constitution Check

_GATE: Must pass before Phase 0 research. Re-check after Phase 1 design._

Verify compliance with `.specify/memory/constitution.md`:

- **Code Quality & Style**: ✅ Yes - Configuration changes only, no code style impact. Changes follow existing patterns in vite.config.mts
- **Testing Standards**: ✅ Yes - Manual verification and integration testing planned. Configuration changes are straightforward and don't require unit tests
- **UX Consistency**: ✅ N/A - This is a backend configuration change with no user-facing UI changes
- **Performance**: ✅ Yes - No performance impact expected. Proxy routing is transparent to application code
- **Component Usage**: ✅ N/A - No component changes required
- **Directory Structure**: ✅ Yes - Configuration changes in `apps/web-antd/vite.config.mts` (business code directory). Environment files at project root
- **Technology Stack**: ✅ Yes - Uses existing Vite, Vue 3, TypeScript stack - all compliant

**No violations or deviations identified.**

## Project Structure

### Documentation (this feature)

```text
specs/[###-feature]/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
apps/web-antd/
├── vite.config.mts      # Update proxy target to https://edi.imotion.ai (no rewrite)

.env.development         # Add VITE_NITRO_MOCK=false, VITE_GLOB_API_URL=/api/v1 (preserve existing fields)
.env.production          # Add VITE_GLOB_API_URL=/api/v1 (preserve existing fields)
```

**Structure Decision**:

- **CRITICAL CONSTRAINT**: Only `apps/web-antd/vite.config.mts` may be modified in `apps/` directory
- Environment files (`.env.development`, `.env.production`) are at project root
- Configuration changes are minimal and focused on environment variables and proxy settings
- **IMPORTANT**: Existing `.env` file fields (e.g., `VITE_DEVTOOLS`) must be preserved when updating
- No changes to `internal/` directory required (mock plugin already supports conditional loading)

## Complexity Tracking

> **No violations identified - all requirements comply with constitution**

## Phase 0: Research & Design Decisions

### Research Areas

1. **Vite Proxy Configuration**: Research Vite proxy configuration for external backend services, path rewriting behavior, and CORS handling
2. **Environment Variable Management**: Understand how Vite loads environment variables and how `VITE_NITRO_MOCK` controls mock service
3. **API URL Configuration**: Research how `VITE_GLOB_API_URL` is used in the application and whether it supports relative paths
4. **Mock Service Disabling**: Understand the mechanism for disabling Nitro mock service through environment variables
5. **Proxy vs Direct API Calls**: Determine when to use proxy vs direct API calls and their implications

### Key Design Decisions

- **Mock Service Control**: Use `VITE_NITRO_MOCK=false` environment variable to disable mock service (existing mechanism)
- **Proxy Configuration**: Update Vite proxy target to `https://edi.imotion.ai` without path rewriting (preserves `/api/v1` prefix)
- **API URL Configuration**: Set `VITE_GLOB_API_URL=/api/v1` (relative path) for API requests
- **Environment-Specific Config**: Use `.env.development` for development, `.env.production` for production
- **Backward Compatibility**: Maintain ability to re-enable mock service by setting `VITE_NITRO_MOCK=true`
- **Preserve Existing Fields**: When updating `.env` files, preserve existing fields like `VITE_DEVTOOLS`

## Phase 1: Design Artifacts

See generated files:

- `research.md` - Detailed research findings and design decisions
- `data-model.md` - Configuration entities and state transitions
- `contracts/` - API routing documentation
- `quickstart.md` - Implementation quickstart guide
