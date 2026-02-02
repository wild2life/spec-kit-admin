import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      title: $t('page.oeeAchievementRate.title'),
      icon: 'lucide:trending-up',
    },
    name: 'OeeAchievementRate',
    path: '/supplier_pro_oee_achievement_rate',
    redirect: '/supplier_pro_oee_achievement_rate/audits',
    children: [
      {
        name: 'OeeAchievementRateAudits',
        path: 'audits',
        component: () =>
          import('#/views/oee-achievement-rate/audits/index.vue'),
        meta: {
          icon: 'lucide:file-text',
          title: $t('page.oeeAchievementRate.audits'),
        },
      },
      {
        name: 'OeeAchievementRateReviews',
        path: 'reviews',
        component: () =>
          import('#/views/oee-achievement-rate/reviews/index.vue'),
        meta: {
          icon: 'lucide:edit',
          title: $t('page.oeeAchievementRate.reviews'),
          authority: ['super_administrator', 'sys_administrator'],
        },
      },
    ],
  },
];

export default routes;
