<script lang="ts" setup>
import type { VbenFormSchema } from '@vben/common-ui';

import { computed, onMounted } from 'vue';
import { useRoute } from 'vue-router';

import { AuthenticationLogin, z } from '@vben/common-ui';
import { $t } from '@vben/locales';

import { useAuthStore } from '#/store';

import FeishuLogin from './feishu-login.vue';

defineOptions({ name: 'Login' });

const authStore = useAuthStore();
const route = useRoute();

const formSchema = computed((): VbenFormSchema[] => {
  return [
    {
      component: 'VbenInput',
      componentProps: {
        placeholder: $t('authentication.usernameTip'),
      },
      fieldName: 'username',
      label: $t('authentication.username'),
      rules: z.string().min(1, { message: $t('authentication.usernameTip') }),
    },
    {
      component: 'VbenInputPassword',
      componentProps: {
        placeholder: $t('authentication.password'),
      },
      fieldName: 'password',
      label: $t('authentication.password'),
      rules: z.string().min(1, { message: $t('authentication.passwordTip') }),
    },
  ];
});

onMounted(() => {
  // Check for Feishu authorization code
  const code = route.query.code as string | undefined;

  if (!code) {
    return;
  }
  const REDIRECT_URI_ROUTER = '/auth/login';
  const redirectUri = `${location.origin}${REDIRECT_URI_ROUTER}`;
  authStore.authLogin({
    code,
    redirect_uri: redirectUri,
  });
});
</script>

<template>
  <AuthenticationLogin
    :form-schema="formSchema"
    :loading="authStore.loginLoading"
    @submit="authStore.authLogin"
    :show-code-login="false"
    :show-qrcode-login="false"
    :show-register="false"
    :show-forget-password="false"
  >
    <template #third-party-login>
      <div class="w-full sm:mx-auto md:max-w-md">
        <div class="mt-4 flex items-center justify-between">
          <span
            class="w-[35%] border-b border-input dark:border-gray-600"
          ></span>
          <span class="text-center text-xs uppercase text-muted-foreground">
            {{ $t('authentication.thirdPartyLogin') }}
          </span>
          <span
            class="w-[35%] border-b border-input dark:border-gray-600"
          ></span>
        </div>

        <div class="mt-4 flex flex-wrap justify-center">
          <FeishuLogin class="mb-3" />
        </div>
      </div>
    </template>
  </AuthenticationLogin>
</template>
