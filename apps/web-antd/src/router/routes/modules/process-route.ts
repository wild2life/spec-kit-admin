import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      title: $t('page.processRoute.title'),
      icon: 'lucide:route',
    },
    name: 'ProcessRoute',
    path: '/supplier_pro_process_sub/audits',
    component: () => import('#/views/process-route/audits/index.vue'),
  },
];

export default routes;
