import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      title: $t('page.supplierConDate.title'),
      icon: 'lucide:calendar',
    },
    name: 'SupplierConDate',
    path: '/supplier_con_date',
    redirect: '/supplier_con_date/audits',
    children: [
      {
        name: 'SupplierConDateAudits',
        path: 'audits',
        component: () => import('#/views/supplier-con-date/audits/index.vue'),
        meta: {
          icon: 'lucide:file-text',
          title: $t('page.supplierConDate.audits'),
        },
      },
      {
        name: 'SupplierConDateReviews',
        path: 'reviews',
        component: () => import('#/views/supplier-con-date/reviews/index.vue'),
        meta: {
          icon: 'lucide:edit',
          title: $t('page.supplierConDate.reviews'),
          authority: ['super_administrator', 'sys_administrator'],
        },
      },
    ],
  },
];

export default routes;
