import type { VbenFormSchema } from '#/adapter/form';
import type { OnActionClickFn, VxeTableGridOptions } from '#/adapter/vxe-table';
import type { SystemRoleApi } from '#/api';
import type { SystemUserApi } from '#/api/system/user';

import { $t } from '#/locales';

export function useGridFormSchema(): VbenFormSchema[] {
  return [
    { component: 'Input', fieldName: 'id', label: $t('system.role.id') },
    {
      component: 'Input',
      fieldName: 'name',
      label: $t('system.role.roleName'),
    },
  ];
}

export function useColumns<T = SystemRoleApi.SystemRole>(
  onActionClick: OnActionClickFn<T>,
): VxeTableGridOptions['columns'] {
  return [
    {
      field: 'id',
      title: $t('system.role.id'),
      width: 200,
    },
    {
      field: 'name',
      title: $t('system.role.roleName'),
      align: 'left',
    },
    {
      field: 'created_at',
      title: $t('system.role.createTime'),
      width: 200,
    },
    {
      align: 'center',
      cellRender: {
        attrs: {
          nameField: 'name',
          nameTitle: $t('system.role.name'),
          onClick: onActionClick,
        },
        name: 'CellOperation',
        options: [
          {
            text: $t('system.role.authorizationMenu'),
            type: 'link',
            size: 'small',
            code: 'permission',
          },
          {
            text: $t('system.role.userManagement'),
            type: 'link',
            size: 'small',
            code: 'user',
          },
          {
            text: $t('system.common.delete'),
            type: 'link',
            size: 'small',
            danger: true,
            code: 'delete',
            popConfirm: {
              title: $t('system.common.actionMessage.deleteConfirm'),
            },
          },
        ],
      },
      field: 'operation',
      fixed: 'right',
      title: $t('system.role.operation'),
      width: 300,
    },
  ];
}

export function useUserColumns<T = SystemUserApi.SystemUser>(
  onActionClick: OnActionClickFn<T>,
): VxeTableGridOptions['columns'] {
  return [
    {
      field: 'id',
      title: $t('system.role.id'),
      width: 200,
    },
    {
      field: 'nickname',
      title: $t('system.user.nickname'),
      align: 'left',
    },
    {
      align: 'center',
      cellRender: {
        attrs: {
          nameField: 'nickname',
          nameTitle: $t('system.user.name'),
          onClick: onActionClick,
        },
        name: 'CellOperation',
        options: [
          {
            text: $t('system.common.operation.remove', [
              $t('system.user.name'),
            ]),
            danger: true,
            code: 'remove',
            popConfirm: {
              title: $t('system.common.actionTitle.remove'),
              description: (row) => {
                return $t('system.common.actionMessage.removeConfirm', [
                  row.nickname,
                ]);
              },
            },
          },
        ],
      },
      field: 'operation',
      fixed: 'right',
      title: $t('system.role.operation'),
      width: 300,
    },
  ];
}
