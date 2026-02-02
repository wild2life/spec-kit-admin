<script setup lang="ts">
import { computed } from 'vue';

import { openWindow } from '@vben/utils';

import { createIconifyIcon } from '@vben-core/icons';
import { VbenIconButton } from '@vben-core/shadcn-ui';

const MdiWechat = createIconifyIcon('icon-park-outline:new-lark');

const FEISHU_APP_ID = 'cli_a99ef467cfe5501c';
const REDIRECT_URI_ROUTER = '/auth/login';

const redirectUri = computed(() => {
  const redirectUri = `${window.location.origin}${REDIRECT_URI_ROUTER}`;
  return encodeURIComponent(redirectUri);
});

const handleLogin = () => {
  openWindow(
    `https://accounts.feishu.cn/open-apis/authen/v1/authorize?client_id=${FEISHU_APP_ID}&redirect_uri=${redirectUri.value}`,
    {
      target: '_blank',
    },
  );
};
</script>

<template>
  <VbenIconButton @click="handleLogin" class="mb-3">
    <MdiWechat />
  </VbenIconButton>
</template>
