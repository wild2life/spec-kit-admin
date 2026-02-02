import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      title: $t('page.defectBusinessData.title'),
      icon: 'lucide:alert-triangle',
      // hideChildrenInMenu: true,
    },
    name: 'DefectBusinessData',
    path: '/supplier_pro_flaw/audits',
    component: () => import('#/views/defect-business-data/audits/index.vue'),
    // redirect: '/supplier_pro_flaw/audits',
    // children: [
    //   {
    //     name: 'DefectBusinessDataAudits',
    //     path: 'audits',
    //     component: () => import('#/views/defect-business-data/audits/index.vue'),
    //     meta: {
    //       icon: 'lucide:file-text',
    //       title: $t('page.defectBusinessData.audits'),
    //     },
    //   },
    // ],
  },
];

export default routes;
