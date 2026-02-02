// plugins/vxe-renderer/useTableActions.ts
import { useAccess } from '@vben/access';
import { useUserStore } from '@vben/stores';
import { isFunction } from '@vben/utils';

export function useTableActions() {
  const { hasAccessByCodes } = useAccess();
  const userStore = useUserStore();

  const isAdmin = () => userStore.userInfo?.id === 1;

  /**
   * 检查权限：如果 auth 存在但不存在于 useAccess store，hasAccessByCodes 返回 false 时不显示按钮
   */
  const checkAuth = (action: any): boolean => {
    if (action.auth) {
      const permissionCodes =
        typeof action.auth === 'string' ? [action.auth] : action.auth || [];

      if (permissionCodes.length > 0 && !hasAccessByCodes(permissionCodes)) {
        return false;
      }
    }

    return true;
  };

  /**
   * normalizeActions：
   * 用于对 actions 进行标准化处理。
   * 主要功能：
   *  1. 超管（id=1）不受 disabled 限制
   *  2. 自动执行 action.xxx 为函数的字段（除了 onClick）
   *     - 例如：disabled: (row) => row.state === 1
   *     - 例如：type: (row) => row.status ? 'primary' : 'link'
   *     - 例如：show: (row) => row.state === 1
   *  3. 权限过滤（auth）
   *  4. 过滤掉 show = false 的项（show 可以是函数或布尔值）
   *  5. disabled 为 true 时禁用按钮但不隐藏
   */
  const normalizeActions = (actions: any[], row: any) =>
    actions
      .map((opt) => {
        const final = { ...opt };

        if (isAdmin()) {
          final.disabled = false;
        }

        /**
         * 遍历所有字段，如果字段是函数，则立即执行
         * 但排除 onClick，因为 onClick 应由用户点击时执行
         */
        Object.keys(final).forEach((key) => {
          // 关键修改：跳过 onClick 的立即执行
          if (key !== 'onClick') {
            final[key] = isFunction(final[key]) ? final[key](row) : final[key];
          }
        });
        return final;
      })
      /**
       * 过滤按钮：
       * 1. 权限判断：如果 auth 存在但不存在于 useAccess store，hasAccessByCodes 返回 false 时不显示按钮
       * 2. show 判断：show 为 function 或 boolean，如果 show 返回 false，也不显示按钮
       *    （show 函数已经在上面被处理成布尔值了）
       */
      .filter((opt) => {
        // 先检查权限
        if (!checkAuth(opt)) {
          return false;
        }

        // 再检查 show：show 为 function 或 boolean，如果 show 返回 false，也不显示按钮
        if (opt.show !== undefined) {
          // show 如果是函数，已经在上面被处理成布尔值了
          return opt.show !== false;
        }

        // 如果没有 show 属性，默认显示
        return true;
      });
  /**
   * groupActions：
   * 负责将按钮分成 “主按钮(main)” 和 “下拉按钮(dropdown)”。
   *
   * 支持 3 种模式：
   *
   * 1) max = 0
   *    所有按钮全部放入 dropdown（右侧的更多菜单）
   *
   * 2) max = -1
   *    所有按钮全部放入 main（不显示 dropdown）
   *
   * 3) 默认 / 具体数字
   *    main 最多保留 max 个按钮，其余放进 dropdown
   */
  const groupActions = (actions: any[], row: any, max = -1) => {
    const visible = normalizeActions(actions, row);
    const main = visible.filter((a) => !a.dropdown);
    const dropdown = visible.filter((a) => a.dropdown);

    // 处理特殊模式
    if (max === 0) {
      // 模式1: 全部强制进入 dropdown
      return { main: [], dropdown: [...main, ...dropdown] };
    } else if (max === -1) {
      // 模式2: 全部强制进入 main（忽略 dropdown 标记）
      return { main: [...main, ...dropdown], dropdown: [] };
    }

    // 默认模式: 根据 max 分页（未传 max 时默认 3）
    const effectiveMax = max ?? 3;
    if (main.length > effectiveMax) {
      return {
        main: main.slice(0, effectiveMax),
        dropdown: [...main.slice(effectiveMax), ...dropdown],
      };
    }

    return { main, dropdown };
  };
  return { isAdmin, normalizeActions, groupActions };
}
