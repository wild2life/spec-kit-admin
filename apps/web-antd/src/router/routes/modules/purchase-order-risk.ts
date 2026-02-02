import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      title: $t('page.purchaseOrderRisk.title'),
      icon: 'lucide:file-warning',
    },
    name: 'PurchaseOrderRisk',
    path: '/supplier_con_po',
    redirect: '/supplier_con_po/audits',
    children: [
      {
        name: 'PurchaseOrderRiskAudits',
        path: 'audits',
        component: () => import('#/views/purchase-order-risk/audits/index.vue'),
        meta: {
          icon: 'lucide:file-text',
          title: $t('page.purchaseOrderRisk.audits'),
        },
      },
      {
        name: 'PurchaseOrderRiskReviews',
        path: 'reviews',
        component: () =>
          import('#/views/purchase-order-risk/reviews/index.vue'),
        meta: {
          icon: 'lucide:edit',
          title: $t('page.purchaseOrderRisk.reviews'),
          authority: ['super_administrator', 'sys_administrator'],
        },
      },
    ],
  },
];

export default routes;
