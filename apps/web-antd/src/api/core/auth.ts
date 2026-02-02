import { baseRequestClient, requestClient } from '#/api/request';

export namespace AuthApi {
  /** 登录接口参数 */
  export interface LoginParams {
    password?: string;
    username?: string;
  }

  /** 登录接口返回值 */
  export interface LoginResult {
    accessToken: string;
  }

  export interface RefreshTokenResult {
    data: string;
    status: number;
  }

  /** Feishu登录接口参数 */
  export interface FeishuLoginParams {
    code: string;
    redirect_uri: string;
  }
}

/**
 * 登录
 */
export async function loginApi(
  data: AuthApi.LoginParams,
): Promise<AuthApi.LoginResult> {
  const res = await requestClient.post('/login', {
    passwd: data.password,
    username: data.username,
  });
  return {
    ...res,
    accessToken: res.token,
    roles: res.user?.is_super
      ? ['super_administrator']
      : res.user?.roles?.map((role: { name: string }) => role.name),
  };
}

/**
 * 刷新accessToken
 */
export async function refreshTokenApi() {
  return baseRequestClient.post<AuthApi.RefreshTokenResult>('/auth/refresh', {
    withCredentials: true,
  });
}

/**
 * 退出登录
 */
export async function logoutApi() {
  return baseRequestClient.post('/auth/logout', {
    withCredentials: true,
  });
}

/**
 * 获取用户权限码
 * Temporarily disabled - permission validation removed
 */
// export async function getAccessCodesApi() {
//   return requestClient.get<string[]>('/auth/codes');
// }

/**
 * Feishu登录
 */
export async function feishuLoginApi(
  data: AuthApi.FeishuLoginParams,
): Promise<AuthApi.LoginResult> {
  const res = await requestClient.post('/feishu-login', data);
  return {
    ...res,
    accessToken: res.token,
    roles: res.user?.is_super
      ? ['super_administrator']
      : res.user?.roles?.map((role: { name: string }) => role.name),
  };
}
