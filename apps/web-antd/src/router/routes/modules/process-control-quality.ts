import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      title: $t('page.processControlQuality.title'),
      icon: 'lucide:clipboard-check',
    },
    name: 'ProcessControlQuality',
    path: '/supplier_pro_cps/audits',
    component: () => import('#/views/process-control-quality/audits/index.vue'),
  },
];

export default routes;
