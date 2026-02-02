import type { Recordable } from '@vben/types';

import { requestClient } from '#/api/request';

export interface ApiItem {
  created_at?: string;
  grp: string;
  id?: number;
  method: string;
  path: string;
  permission?: string;
  updated_at?: string;
}

async function getApiListApi() {
  const res = await requestClient.get<Recordable<any>>('/apis/enums');
  return res;
}

async function createApi(data: ApiItem) {
  return await requestClient.post('/apis', data);
}

async function deleteApi(id: number) {
  return await requestClient.delete(`/apis/${id}`);
}

export { createApi, deleteApi, getApiListApi };
