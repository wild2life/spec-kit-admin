import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      title: $t('page.oeeTimeDetails.title'),
      icon: 'lucide:clock',
      hideChildrenInMenu: true,
    },
    name: 'OeeTimeDetails',
    path: '/supplier_pro_oee_time_details/audits',
    component: () => import('#/views/oee-time-details/audits/index.vue'),
    // children: [
    //   {
    //     name: 'OeeTimeDetailsAudits',
    //     path: 'audits',
    //     component: () => import('#/views/oee-time-details/audits/index.vue'),
    //     meta: {
    //       icon: 'lucide:file-text',
    //       title: $t('page.oeeTimeDetails.audits'),
    //     },
    //   },
    // ],
  },
];

export default routes;
