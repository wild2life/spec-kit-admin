import type { UserInfo } from '@vben/types';

import { requestClient } from '#/api/request';

/**
 * 获取用户信息
 */
export interface User extends UserInfo {
  nickname: string;
  avatar_url: string;
  id: number;
  updated_at: string;
  created_at: string;
  username: string;
  email: string;
  is_super: boolean;
  permissions: unknown;
  state: number;
  err_login_count: number;
  err_login_at: number;
}

export async function getUserInfoApi(): Promise<User> {
  const res = await requestClient.get('/users/profile');
  return {
    ...res,
    realName: res.nickname,
    avatar: res.avatar_url,
    roles: res.is_super
      ? ['super_administrator']
      : res.roles?.map((role: { name: string }) => role.name),
  };
}

export async function getUsersApi(): Promise<User[]> {
  const res = await requestClient.get('/users', {
    params: {
      page: 1,
      limit: 1000,
    },
  });
  return res.list.map(
    (it: {
      email: string;
      id: number;
      nickname: string;
      username: string;
    }) => ({
      label: `${it.nickname}(${it.username})`,
      value: it.id,
    }),
  );
}
