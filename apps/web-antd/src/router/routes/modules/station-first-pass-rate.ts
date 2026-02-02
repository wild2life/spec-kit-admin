import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      title: $t('page.stationFirstPassRate.title'),
      icon: 'lucide:target',
    },
    name: 'StationFirstPassRate',
    path: '/supplier_pro_station_first_passyield',
    redirect: '/supplier_pro_station_first_passyield/audits',
    children: [
      {
        name: 'StationFirstPassRateAudits',
        path: 'audits',
        component: () =>
          import('#/views/station-first-pass-rate/audits/index.vue'),
        meta: {
          icon: 'lucide:file-text',
          title: $t('page.stationFirstPassRate.audits'),
        },
      },
      {
        name: 'StationFirstPassRateReviews',
        path: 'reviews',
        component: () =>
          import('#/views/station-first-pass-rate/reviews/index.vue'),
        meta: {
          icon: 'lucide:edit',
          title: $t('page.stationFirstPassRate.reviews'),
          authority: ['super_administrator', 'sys_administrator'],
        },
      },
    ],
  },
];

export default routes;
