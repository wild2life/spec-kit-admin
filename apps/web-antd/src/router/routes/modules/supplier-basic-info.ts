import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      title: $t('page.supplierBasicInfo.title'),
      icon: 'lucide:building',
    },
    name: 'SupplierBasicInfo',
    path: '/supplier_info/audits',
    component: () => import('#/views/supplier-basic-info/audits/index.vue'),
  },
];

export default routes;
