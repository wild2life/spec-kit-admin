import { defineOverridesPreferences } from '@vben/preferences';

/**
 * @description 项目配置文件
 * 只需要覆盖项目中的一部分配置，不需要的配置不用覆盖，会自动使用默认配置
 * !!! 更改配置后请清空缓存，否则可能不生效
 */
export const overridesPreferences = defineOverridesPreferences({
  // overrides
  app: {
    name: import.meta.env.VITE_APP_TITLE,
    loginExpiredMode: 'page',
    accessMode: 'frontend',
    enableRefreshToken: false,
    defaultHomePath: '/sqe_supplier_bom/audits',
  },
  theme: {
    mode: 'light',
    semiDarkSidebar: true,
  },
  logo: {
    source: import.meta.env.VITE_APP_LOGO,
  },
  widget: {
    lockScreen: false,
    timezone: false,
  },
  // navigation: {
  //   accordion: false,
  // },
  sidebar: {
    autoActivateChild: true,
  },
});
