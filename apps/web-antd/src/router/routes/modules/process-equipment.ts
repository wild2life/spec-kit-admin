import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      title: $t('page.processEquipment.title'),
      icon: 'lucide:wrench',
    },
    name: 'ProcessEquipment',
    path: '/supplier_pro_process_equipment/audits',
    component: () => import('#/views/process-equipment/audits/index.vue'),
  },
];

export default routes;
