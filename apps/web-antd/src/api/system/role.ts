import type { Recordable } from '@vben/types';

import { requestClient } from '#/api/request';

export namespace SystemRoleApi {
  export interface SystemRole {
    [key: string]: any;
    id: number;
    name: string;
    permissions: Recordable<any>[] | string[];
  }
}

/**
 * 获取角色列表数据
 */
async function getRoleList(params: Recordable<any>) {
  return requestClient.get<Array<SystemRoleApi.SystemRole>>('/roles', {
    params,
  });
}

async function getAllRoleList() {
  return requestClient.get<Array<SystemRoleApi.SystemRole>>('/roles/enums');
}

async function getRoleDetail(id: number) {
  return requestClient.get<SystemRoleApi.SystemRole>(`/roles/${id}`);
}

/**
 * 创建角色
 * @param data 角色数据
 */
async function createRole(data: Omit<SystemRoleApi.SystemRole, 'id'>) {
  return requestClient.post('/roles', data);
}

/**
 * 更新角色
 *
 * @param id 角色 ID
 * @param data 角色数据
 */
async function updateRole(id: number, data: number[]) {
  return requestClient.put(`/roles/${id}/permissions`, {
    permissions: data,
  });
}

/**
 * 删除角色
 * @param id 角色 ID
 */
async function deleteRole(id: string) {
  return requestClient.delete(`/roles/${id}`);
}

export {
  createRole,
  deleteRole,
  getAllRoleList,
  getRoleDetail,
  getRoleList,
  updateRole,
};
