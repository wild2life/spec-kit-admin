import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      title: $t('page.modificationRules.title'),
      icon: 'lucide:settings-2',
      authority: ['super_administrator', 'sys_administrator'],
      order: 1000,
    },
    name: 'ModificationRules',
    path: 'modification-rules',
    component: () => import('#/views/modification-rules/index.vue'),
  },
];

export default routes;
