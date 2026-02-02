# Implementation Plan: Feishu Third-Party Authentication

**Branch**: `002-feishu-auth` | **Date**: 2024-12-04 | **Spec**: [spec.md](./spec.md) **Input**: Feature specification from `/specs/002-feishu-auth/spec.md`

## Summary

This feature adds Feishu (Lark) third-party authentication to the existing login system. Users can authenticate using their Feishu credentials through an OAuth 2.0 authorization code flow. The implementation includes:

1. **Feishu Login Button**: Add a Feishu login button to the existing login page, following the pattern established by Dingding login
2. **OAuth Redirect Flow**: Redirect users to Feishu authentication interface when clicking the button
3. **Code Processing**: Handle the authorization code returned from Feishu and exchange it for an access token via backend API
4. **Integration with useAuthStore**: Extend the existing authentication store to support Feishu login flow

The technical approach follows the existing Dingding login pattern, using OAuth 2.0 authorization code flow with redirect-based authentication.

## Technical Context

**Language/Version**: TypeScript 5.x, Vue 3.x  
**Primary Dependencies**: Vue 3 Composition API, ant-design-vue, Vue Router, @vben/request, Pinia  
**Storage**: Browser localStorage/sessionStorage for OAuth state (if needed), backend session management  
**Testing**: Vitest (unit tests), Vue Test Utils (component tests)  
**Target Platform**: Web browser (modern browsers supporting ES2020+)  
**Project Type**: Web application (Vue 3 SPA)  
**Performance Goals**:

- Feishu authentication redirect should complete in < 30 seconds (user interaction time)
- Code processing and login completion should complete in < 2 seconds after receiving code
- No impact on existing username/password login performance

**Constraints**:

- **CRITICAL**: Only files in `apps/*` directory may be modified or created (no changes to `packages/` directory)
- Must maintain backward compatibility with existing username/password login
- Must follow Vben component patterns and code style from playground
- Must use existing useAuthStore for authentication logic
- Must support environment-specific redirect URLs (production vs development)
- Must use `AuthenticationLogin` component's `third-party-login` slot to add Feishu login button (cannot modify packages/effects/common-ui)

**Scale/Scope**:

- Single authentication method addition (Feishu)
- One new API endpoint integration (`/feishu-login`)
- One new UI component (Feishu login button)
- Updates to existing login page and auth store

## Constitution Check

_GATE: Must pass before Phase 0 research. Re-check after Phase 1 design._

Verify compliance with `.specify/memory/constitution.md`:

- **Code Quality & Style**: ✅ Yes - Will follow playground code style patterns, using Composition API with `<script setup>`, TypeScript strict mode
- **Testing Standards**: ✅ Yes - Will include unit tests for Feishu login component and integration tests for OAuth flow
- **UX Consistency**: ✅ Yes - Will use VbenIconButton component (same as Dingding login), ant-design-vue for error messages, maintain consistent styling with TailwindCSS
- **Performance**: ✅ Yes - OAuth redirect is external (Feishu), code processing is lightweight, no bundle size impact (reusing existing patterns)
- **Component Usage**: ✅ Yes - Will use VbenIconButton (not creating custom button), following ThirdPartyLogin component pattern
- **Directory Structure**: ✅ Yes - Code will be placed in `apps/web-antd/src/` (business code), API functions in `apps/web-antd/src/api/core/`. **CRITICAL**: No modifications to `packages/` directory
- **Technology Stack**: ✅ Yes - Vue 3 + Composition API, TypeScript, TailwindCSS, ant-design-vue - all compliant

**No violations or deviations identified.**

## Project Structure

### Documentation (this feature)

```text
specs/002-feishu-auth/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
│   ├── feishu-login-api.yaml
│   └── feishu-oauth-flow.md
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
apps/web-antd/
├── src/
│   ├── api/
│   │   └── core/
│   │       └── auth.ts                    # Add feishuLoginApi function
│   ├── store/
│   │   └── auth.ts                        # Add feishuAuthLogin method
│   ├── views/
│   │   └── _core/
│   │       └── authentication/
│   │           ├── login.vue              # Add code detection, Feishu login handling, and third-party-login slot
│   │           └── feishu-login.vue       # New component (similar to dingding-login.vue pattern)
│   └── locales/
│       └── langs/
│           ├── zh-CN/
│           │   └── page.json              # Add Feishu login i18n keys to auth section
│           └── en-US/
│               └── page.json              # Add Feishu login i18n keys to auth section
```

**Structure Decision**:

- **CRITICAL CONSTRAINT**: All code changes must be within `apps/web-antd/` directory only
- Create `feishu-login.vue` component in `apps/web-antd/src/views/_core/authentication/` (not in packages)
- Use `AuthenticationLogin` component's `third-party-login` slot to inject Feishu login button
- Add internationalization keys to `apps/web-antd/src/locales/langs/*/page.json` (not packages/locales)
- The login page will detect the `code` query parameter and trigger Feishu authentication via `useAuthStore`
- Feishu icon will be implemented as inline SVG in the component (no dependency on packages/icons)

## Complexity Tracking

> **No violations identified - all requirements comply with constitution**

## Phase 0: Research & Design Decisions

### Research Areas

1. **Feishu OAuth 2.0 Flow**: Research Feishu's OAuth 2.0 authorization code flow, required parameters, and redirect URL handling
2. **Environment Configuration**: Determine how to configure different redirect URLs for production vs development environments
3. **State Parameter**: Evaluate whether to use OAuth state parameter for CSRF protection
4. **Error Handling**: Research Feishu OAuth error response formats and error codes
5. **Integration Pattern**: Study existing Dingding login implementation to ensure consistency

### Key Design Decisions

- **OAuth Flow**: Authorization code flow (standard OAuth 2.0)
- **Redirect URL**: Environment-specific (production: `https://edi.imotion.ai/auth/login`, development: `localhost:port/auth/login`)
- **Code Processing**: Detect `code` query parameter in login route, call backend `/feishu-login` endpoint
- **Component Pattern**: Follow Dingding login component structure for consistency
- **State Management**: Extend existing `useAuthStore` with `feishuAuthLogin` method

## Phase 1: Design Artifacts

See generated files:

- `research.md` - Detailed research findings and design decisions
- `data-model.md` - Authentication entities and state transitions
- `contracts/feishu-login-api.yaml` - OpenAPI specification for Feishu login endpoint
- `contracts/feishu-oauth-flow.md` - OAuth flow documentation
- `quickstart.md` - Implementation quickstart guide
