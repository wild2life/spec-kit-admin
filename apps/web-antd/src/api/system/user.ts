import type { Recordable } from '@vben/types';

import { requestClient } from '../request';

export namespace SystemUserApi {
  export interface SystemUser {
    [key: string]: any;
    id: number;
    name: string;
    roles: [];
  }
}
/**
 * 获取角色列表数据
 */
async function getUserList(params: Recordable<any>) {
  return requestClient.get<Array<SystemUserApi.SystemUser>>('/users', {
    params,
  });
}

async function setUserPermission(id: number, roles: number[]) {
  return requestClient.put(`/users/${id}/roles`, {
    roles,
  });
}

async function getUserInfo(id: number) {
  return requestClient.get<SystemUserApi.SystemUser>(`/users/${id}`);
}

export { getUserInfo, getUserList, setUserPermission };
