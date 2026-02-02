import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      title: $t('page.productionScheduling.title'),
      icon: 'lucide:calendar',
    },
    name: 'ProductionScheduling',
    path: '/supplier_pro_schedue/audits',
    component: () => import('#/views/production-scheduling/audits/index.vue'),
  },
];

export default routes;
