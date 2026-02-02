import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      title: $t('page.attachmentData.title'),
      icon: 'lucide:paperclip',
      // hideChildrenInMenu: true,
    },
    name: 'AttachmentData',
    path: '/supplier_pro_attachment_data/audits',
    // redirect: '/supplier_pro_attachment_data/audits',
    component: () => import('#/views/attachment-data/audits/index.vue'),
    // children: [
    //   {
    //     name: 'AttachmentDataAudits',
    //     path: 'audits',
    //     component: () => import('#/views/attachment-data/audits/index.vue'),
    //     meta: {
    //       icon: 'lucide:file-text',
    //       title: $t('page.attachmentData.audits'),
    //     },
    //   },
    // ],
  },
];

export default routes;
