import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      title: $t('page.materialMasterData.title'),
      icon: 'lucide:box',
      // hideChildrenInMenu: true,
    },
    name: 'MaterialMasterData',
    path: '/supplier_pro_material_data/audits',
    component: () => import('#/views/material-master-data/audits/index.vue'),
    // children: [
    //   {
    //     name: 'MaterialMasterDataAudits',
    //     path: 'audits',
    //     component: () =>
    //       import('#/views/material-master-data/audits/index.vue'),
    //     meta: {
    //       icon: 'lucide:file-text',
    //       title: $t('page.materialMasterData.audits'),
    //     },
    //   },
    // ],
  },
];

export default routes;
