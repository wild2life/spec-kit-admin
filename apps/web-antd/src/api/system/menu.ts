import type { Recordable } from '@vben/types';

import { requestClient } from '#/api/request';

type ApiItem = {
  created_at: string;
  grp: string;
  id: number;
  method: string;
  path: string;
  permission: string;
  updated_at: string;
};

async function getMenuList() {
  const res = await requestClient.get<Recordable<ApiItem[]>>('/apis/enums');
  return res;
}

export { getMenuList };
