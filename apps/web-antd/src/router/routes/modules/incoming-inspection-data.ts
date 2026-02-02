import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      title: $t('page.incomingInspectionData.title'),
      icon: 'lucide:clipboard-check',
    },
    name: 'IncomingInspectionData',
    path: '/pro_material_stock',
    redirect: '/pro_material_stock/audits',
    children: [
      {
        name: 'IncomingInspectionDataAudits',
        path: 'audits',
        component: () =>
          import('#/views/incoming-inspection-data/audits/index.vue'),
        meta: {
          icon: 'lucide:file-text',
          title: $t('page.incomingInspectionData.audits'),
        },
      },
      {
        name: 'IncomingInspectionDataReviews',
        path: 'reviews',
        component: () =>
          import('#/views/incoming-inspection-data/reviews/index.vue'),
        meta: {
          icon: 'lucide:edit',
          title: $t('page.incomingInspectionData.reviews'),
          authority: ['super_administrator', 'sys_administrator'],
        },
      },
    ],
  },
];

export default routes;
