import type { VbenFormSchema } from '#/adapter/form';
import type { OnActionClickFn, VxeTableGridOptions } from '#/adapter/vxe-table';
import type { ApiTableResponse, SystemRoleApi, SystemUserApi } from '#/api';

import { getRoleList, getUsersApi } from '#/api';
import { $t } from '#/locales';

export function useGridFormSchema(): VbenFormSchema[] {
  return [
    {
      component: 'ApiSelect',
      fieldName: 'id',
      label: $t('system.user.nickname'),
      componentProps: {
        api: getUsersApi,
        labelField: 'label',
        valueField: 'id',
        allowClear: true,
      },
    },
    {
      component: 'ApiSelect',
      componentProps: {
        api: getRoleList,
        allowClear: true,
        afterFetch: (data: ApiTableResponse<SystemUserApi.SystemUser>) => {
          return data.list.map((item: any) => ({
            label: item.name,
            value: item.id,
          }));
        },
      },
      fieldName: 'role_id',
      label: $t('system.role.name'),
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
      field: 'nickname',
      title: $t('system.user.nickname'),
      align: 'left',
    },
    {
      field: 'roles',
      title: $t('system.role.name'),
      align: 'center',
      slots: { default: 'role' },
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
            text: $t('system.user.roleManagement'),
            type: 'link',
            size: 'small',
            code: 'role',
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
