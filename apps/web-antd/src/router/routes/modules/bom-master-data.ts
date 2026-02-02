import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      title: $t('page.bomMasterData.title'),
      icon: 'lucide:package',
      // hideChildrenInMenu: true,
    },
    name: 'BomMasterData',
    path: '/sqe_supplier_bom/audits',
    component: () => import('#/views/bom-master-data/audits/index.vue'),
    // redirect: '/sqe_supplier_bom/audits',
    // children: [
    //   {
    //     name: 'BomMasterDataAudits',
    //     path: 'audits',
    //     component: () => import('#/views/bom-master-data/audits/index.vue'),
    //     meta: {
    //       icon: 'lucide:file-text',
    //       title: $t('page.bomMasterData.audits'),
    //     },
    //   },
    // ],
  },
];

export default routes;
