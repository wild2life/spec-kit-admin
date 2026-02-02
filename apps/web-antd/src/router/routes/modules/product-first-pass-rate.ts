import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      title: $t('page.productFirstPassRate.title'),
      icon: 'lucide:check-circle',
    },
    name: 'ProductFirstPassRate',
    path: '/supplier_pro_first_passyield',
    redirect: '/supplier_pro_first_passyield/audits',
    children: [
      {
        name: 'ProductFirstPassRateAudits',
        path: 'audits',
        component: () =>
          import('#/views/product-first-pass-rate/audits/index.vue'),
        meta: {
          icon: 'lucide:file-text',
          title: $t('page.productFirstPassRate.audits'),
        },
      },
      {
        name: 'ProductFirstPassRateReviews',
        path: 'reviews',
        component: () =>
          import('#/views/product-first-pass-rate/reviews/index.vue'),
        meta: {
          icon: 'lucide:edit',
          title: $t('page.productFirstPassRate.reviews'),
          authority: ['super_administrator', 'sys_administrator'],
        },
      },
    ],
  },
];

export default routes;
