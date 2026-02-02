import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      title: $t('page.supplierSinvData.title'),
      icon: 'lucide:package',
    },
    name: 'SupplierSinvData',
    path: '/supplier_sinv_data_main/audits',
    component: () => import('#/views/supplier-sinv-data/audits/index.vue'),
  },
];

export default routes;
