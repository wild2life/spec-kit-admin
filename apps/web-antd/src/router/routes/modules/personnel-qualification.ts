import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      title: $t('page.personnelQualification.title'),
      icon: 'lucide:user-check',
      hideChildrenInMenu: true,
    },
    name: 'PersonnelQualification',
    path: '/supplier_employee/audits',
    component: () => import('#/views/personnel-qualification/audits/index.vue'),
    // children: [
    //   {
    //     name: 'PersonnelQualificationAudits',
    //     path: 'audits',
    //     component: () =>
    //       import('#/views/personnel-qualification/audits/index.vue'),
    //     meta: {
    //       icon: 'lucide:file-text',
    //       title: $t('page.personnelQualification.audits'),
    //     },
    //   },
    // ],
  },
];

export default routes;
