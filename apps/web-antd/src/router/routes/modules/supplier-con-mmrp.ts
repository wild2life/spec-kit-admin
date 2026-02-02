import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      title: $t('page.supplierConMmrp.title'),
      icon: 'lucide:package',
    },
    name: 'SupplierConMmrp',
    path: '/supplier_con_mmrp',
    redirect: '/supplier_con_mmrp/audits',
    children: [
      {
        name: 'SupplierConMmrpAudits',
        path: 'audits',
        component: () => import('#/views/supplier-con-mmrp/audits/index.vue'),
        meta: {
          icon: 'lucide:file-text',
          title: $t('page.supplierConMmrp.audits'),
        },
      },
      {
        name: 'SupplierConMmrpReviews',
        path: 'reviews',
        component: () => import('#/views/supplier-con-mmrp/reviews/index.vue'),
        meta: {
          icon: 'lucide:edit',
          title: $t('page.supplierConMmrp.reviews'),
          authority: ['super_administrator', 'sys_administrator'],
        },
      },
    ],
  },
];

export default routes;
