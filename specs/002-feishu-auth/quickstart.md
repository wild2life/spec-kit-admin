# Quickstart: Feishu Third-Party Authentication Implementation

**Feature**: Feishu Third-Party Authentication  
**Date**: 2024-12-04

## Overview

This guide provides step-by-step instructions for implementing Feishu third-party authentication in the EDI Web application.

## Prerequisites

- Feishu App ID: `cli_a99ef467cfe5501c`
- Backend API endpoint: `POST /feishu-login` (must be implemented)
- Redirect URIs registered in Feishu app settings:
  - Production: `https://edi.imotion.ai/auth/login`
  - Development: `http://localhost:*` (wildcard for dynamic ports)

## Implementation Steps

### Step 1: Add Feishu Login API Function

**File**: `apps/web-antd/src/api/core/auth.ts`

Add the Feishu login API function:

```typescript
export namespace AuthApi {
  // ... existing interfaces ...

  /** Feishu登录接口参数 */
  export interface FeishuLoginParams {
    code: string;
  }
}

/**
 * Feishu登录
 */
export async function feishuLoginApi(data: AuthApi.FeishuLoginParams) {
  return requestClient.post<AuthApi.LoginResult>('/feishu-login', data);
}
```

### Step 2: Extend Auth Store

**File**: `apps/web-antd/src/store/auth.ts`

Add Feishu login method to `useAuthStore`:

```typescript
import { feishuLoginApi } from '#/api';

export const useAuthStore = defineStore('auth', () => {
  // ... existing code ...

  /**
   * Feishu第三方登录
   * Feishu third-party login
   * @param code 飞书授权码
   */
  async function feishuAuthLogin(code: string) {
    let userInfo: null | UserInfo = null;
    try {
      loginLoading.value = true;
      const { accessToken } = await feishuLoginApi({ code });

      if (accessToken) {
        accessStore.setAccessToken(accessToken);

        const [fetchUserInfoResult, accessCodes] = await Promise.all([
          fetchUserInfo(),
          getAccessCodesApi(),
        ]);

        userInfo = fetchUserInfoResult;

        userStore.setUserInfo(userInfo);
        accessStore.setAccessCodes(accessCodes);

        if (accessStore.loginExpired) {
          accessStore.setLoginExpired(false);
        } else {
          await router.push(
            userInfo.homePath || preferences.app.defaultHomePath,
          );
        }

        if (userInfo?.realName) {
          notification.success({
            description: `${$t('authentication.loginSuccessDesc')}:${userInfo?.realName}`,
            duration: 3,
            message: $t('authentication.loginSuccess'),
          });
        }
      }
    } catch (error) {
      // Error handling
      const errorMessage =
        (
          error as {
            response?: { data?: { error?: string; message?: string } };
          }
        )?.response?.data?.error ||
        (error as { response?: { data?: { message?: string } } })?.response
          ?.data?.message ||
        $t('authentication.feishuLoginError');

      notification.error({
        message: $t('authentication.feishuLoginError'),
        description: errorMessage,
        duration: 3,
      });
    } finally {
      loginLoading.value = false;
    }

    return {
      userInfo,
    };
  }

  return {
    // ... existing exports ...
    feishuAuthLogin,
  };
});
```

### Step 3: Create Feishu Login Component

**File**: `apps/web-antd/src/views/_core/authentication/feishu-login.vue`

**IMPORTANT**: This component must be created in `apps/web-antd/` directory, not in `packages/`.

Create the Feishu login component (similar to `dingding-login.vue` pattern):

```vue
<script setup lang="ts">
import { useRoute } from 'vue-router';

import { $t } from '@vben/locales';

import { VbenIconButton } from '@vben-core/shadcn-ui';

interface Props {
  clientId?: string;
  redirectUri?: string;
}

const props = defineProps<Props>();
const route = useRoute();

const FEISHU_APP_ID = 'cli_a99ef467cfe5501c';
const FEISHU_AUTH_URL =
  'https://accounts.feishu.cn/open-apis/authen/v1/authorize';

const getRedirectUri = () => {
  const { redirectUri } = props;
  if (redirectUri) {
    return redirectUri;
  }

  // Auto-detect based on environment
  if (import.meta.env.PROD) {
    return 'https://edi.imotion.ai/auth/login';
  }

  return `${window.location.origin}${route.fullPath}`;
};

const handleLogin = () => {
  try {
    const redirectUri = getRedirectUri();

    // Validate redirect URI
    if (!redirectUri || !redirectUri.startsWith('http')) {
      if (import.meta.env.DEV) {
        console.error('[Feishu Auth] Invalid redirect URI:', redirectUri);
      }
      return;
    }

    const clientId = props.clientId || FEISHU_APP_ID;

    // Validate client ID
    if (!clientId) {
      if (import.meta.env.DEV) {
        console.error('[Feishu Auth] Missing client ID');
      }
      return;
    }

    const authUrl = `${FEISHU_AUTH_URL}?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&response_type=code&scope=openid`;

    if (import.meta.env.DEV) {
      console.log('[Feishu Auth] Redirecting to:', authUrl);
    }

    window.location.href = authUrl;
  } catch (error) {
    if (import.meta.env.DEV) {
      console.error('[Feishu Auth] Error initiating login:', error);
    }
  }
};
</script>

<template>
  <VbenIconButton
    @click="handleLogin"
    :tooltip="$t('auth.feishuLogin')"
    tooltip-side="top"
    class="mb-3"
  >
    <!-- Feishu icon SVG inline (cannot use packages/icons) -->
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1024 1024"
      width="20"
      height="20"
      fill="currentColor"
    >
      <path
        d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm0 820c-205.4 0-372-166.6-372-372S306.6 140 512 140s372 166.6 372 372-166.6 372-372 372zm218.5-490.5c-8.1 0-14.7 6.6-14.7 14.7v98.3c0 8.1 6.6 14.7 14.7 14.7h49.1c8.1 0 14.7-6.6 14.7-14.7v-98.3c0-8.1-6.6-14.7-14.7-14.7h-49.1zm-437 0c-8.1 0-14.7 6.6-14.7 14.7v98.3c0 8.1 6.6 14.7 14.7 14.7h49.1c8.1 0 14.7-6.6 14.7-14.7v-98.3c0-8.1-6.6-14.7-14.7-14.7h-49.1zm218.5 0c-8.1 0-14.7 6.6-14.7 14.7v98.3c0 8.1 6.6 14.7 14.7 14.7h49.1c8.1 0 14.7-6.6 14.7-14.7v-98.3c0-8.1-6.6-14.7-14.7-14.7h-49.1z"
        fill="#1E88E5"
      />
    </svg>
  </VbenIconButton>
</template>
```

### Step 4: Integrate Feishu Login into Login Page

**File**: `apps/web-antd/src/views/_core/authentication/login.vue`

**IMPORTANT**: Use `AuthenticationLogin` component's `third-party-login` slot to add Feishu login button. Do not modify `packages/effects/common-ui/src/ui/authentication/third-party-login.vue`.

Add Feishu login via slot:

### Step 5: Add Code Detection to Login Page

**File**: `apps/web-antd/src/views/_core/authentication/login.vue`

**Note**: This step is combined with Step 4. Add code detection and automatic processing, plus Feishu login button via slot:

```vue
<script lang="ts" setup>
// ... existing imports ...
import { onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import { message } from 'ant-design-vue';

import { useAuthStore } from '#/store';

import FeishuLogin from './feishu-login.vue';

const route = useRoute();
const router = useRouter();
const authStore = useAuthStore();
const isProcessingFeishuCode = ref(false);

// ... existing code ...

onMounted(async () => {
  // ... existing onMounted code ...

  // Check for Feishu authorization code
  const code = route.query.code as string | undefined;
  const error = route.query.error as string | undefined;

  if (error) {
    // Handle Feishu error (e.g., user cancelled)
    if (error === 'access_denied') {
      message.warning($t('auth.feishuLoginCancelled'));
    } else {
      message.error($t('auth.feishuLoginError'));
    }
    // Clean up URL
    router.replace({ path: route.path, query: {} });
    return;
  }

  if (code && !isProcessingFeishuCode.value) {
    // Process Feishu authorization code
    const codeValue = Array.isArray(code) ? code[0] : code;
    isProcessingFeishuCode.value = true;
    try {
      if (import.meta.env.DEV) {
        console.log('[Feishu Auth] Processing authorization code');
      }
      await authStore.feishuAuthLogin(codeValue);
      // Clean up URL
      router.replace({ path: route.path, query: {} });
    } catch (error) {
      // Error already handled in feishuAuthLogin
      if (import.meta.env.DEV) {
        console.error('[Feishu Auth] Error processing code:', error);
      }
      // Clean up URL
      router.replace({ path: route.path, query: {} });
    } finally {
      isProcessingFeishuCode.value = false;
    }
  }
});
</script>

<template>
  <AuthenticationLogin
    :form-schema="formSchema"
    :loading="authStore.loginLoading"
    @submit="authStore.authLogin"
  >
    <template #third-party-login>
      <div class="w-full sm:mx-auto md:max-w-md">
        <div class="mt-4 flex items-center justify-between">
          <span
            class="border-input w-[35%] border-b dark:border-gray-600"
          ></span>
          <span class="text-muted-foreground text-center text-xs uppercase">
            {{ $t('authentication.thirdPartyLogin') }}
          </span>
          <span
            class="border-input w-[35%] border-b dark:border-gray-600"
          ></span>
        </div>

        <div class="mt-4 flex flex-wrap justify-center">
          <FeishuLogin class="mb-3" />
        </div>
      </div>
    </template>
  </AuthenticationLogin>
</template>
```

### Step 6: Add Internationalization Keys

**IMPORTANT**: Add i18n keys to `page.json` files, not `authentication.json` (which is in packages).

**File**: `apps/web-antd/src/locales/langs/zh-CN/page.json`

Add Chinese translations to the `auth` section:

```json
{
  "auth": {
    "login": "登录",
    "register": "注册",
    "codeLogin": "验证码登录",
    "qrcodeLogin": "二维码登录",
    "forgetPassword": "忘记密码",
    "profile": "个人中心",
    "feishuLogin": "飞书登录",
    "feishuLoginError": "飞书登录失败，请稍后再试",
    "feishuLoginCancelled": "已取消飞书登录"
  }
}
```

**File**: `apps/web-antd/src/locales/langs/en-US/page.json`

Add English translations to the `auth` section:

```json
{
  "auth": {
    "login": "Login",
    "register": "Register",
    "codeLogin": "Code Login",
    "qrcodeLogin": "Qr Code Login",
    "forgetPassword": "Forget Password",
    "profile": "Profile",
    "feishuLogin": "Feishu Login",
    "feishuLoginError": "Feishu login failed, please try again",
    "feishuLoginCancelled": "Feishu login cancelled"
  }
}
```

### Step 7: Feishu Icon Implementation

**IMPORTANT**: Cannot modify `packages/icons`, so Feishu icon is implemented as inline SVG in the `feishu-login.vue` component (see Step 3).

No additional icon file needed.

## Testing

### Manual Testing

1. **Start Development Server**:

   ```bash
   cd apps/web-antd
   pnpm dev
   ```

2. **Test Feishu Login Flow**:
   - Navigate to login page
   - Click Feishu login button
   - Verify redirect to Feishu authentication page
   - Authenticate with Feishu credentials
   - Verify redirect back to `/auth/login?code=xxx`
   - Verify automatic code processing
   - Verify successful login and redirect

3. **Test Error Scenarios**:
   - Cancel authentication at Feishu → Verify error message
   - Test with invalid code → Verify error handling
   - Test network errors → Verify error handling

### Unit Testing

Create unit tests for:

- `feishuLoginApi` function
- `feishuAuthLogin` method in auth store
- `FeishuLogin` component
- Code detection logic in login page

## Troubleshooting

### Common Issues

1. **Redirect URI Mismatch**:
   - Ensure redirect URI is registered in Feishu app settings
   - Verify redirect URI matches exactly (including protocol, domain, path)

2. **Code Not Detected**:
   - Check browser console for errors
   - Verify `onMounted` hook is executing
   - Check route query parameters

3. **Backend API Errors**:
   - Verify backend `/feishu-login` endpoint is implemented
   - Check backend logs for Feishu API errors
   - Verify Feishu App ID and secret are correct in backend

4. **Icon Not Displaying**:
   - Verify Feishu icon exists in `@vben/icons`
   - Check icon import path
   - Verify icon component is properly exported

## Next Steps

After implementation:

1. Test in development environment
2. Test in staging environment (if available)
3. Deploy to production
4. Monitor error logs for issues
5. Gather user feedback

## References

- [Feishu OAuth Documentation](https://open.feishu.cn/document/ukTMukTMukTM/uMTNz4yM1MjLzUzM)
- [Dingding Login Implementation](../packages/effects/common-ui/src/ui/authentication/dingding-login.vue)
- [Auth Store Implementation](../apps/web-antd/src/store/auth.ts)
