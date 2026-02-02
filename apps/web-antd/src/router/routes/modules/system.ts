import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      icon: 'lucide:settings',
      title: $t('system.title'),
      authority: ['super_administrator', 'sys_administrator'],
      order: 1000,
    },
    name: 'System',
    path: '/system',
    redirect: '/system/role',
    children: [
      {
        path: '/system/role',
        name: 'SystemRole',
        meta: {
          icon: 'lucide:user-plus',
          authority: ['super_administrator', 'sys_administrator'],
          title: $t('system.role.title'),
        },
        component: () => import('#/views/system/role/list.vue'),
      },
      {
        path: '/system/user',
        name: 'SystemUser',
        meta: {
          icon: 'lucide:file-user',
          authority: ['super_administrator', 'sys_administrator'],
          title: $t('system.user.title'),
        },
        component: () => import('#/views/system/user/list.vue'),
      },
      {
        meta: {
          icon: 'lucide:git-merge',
          title: $t('system.api.title'),
          authority: ['super_administrator', 'sys_administrator'],
        },
        name: 'SystemApi',
        path: '/system/api',
        component: () => import('#/views/system/api/list.vue'),
      },
    ],
  },
];

export default routes;
