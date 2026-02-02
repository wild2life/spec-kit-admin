import type { VbenFormSchema } from '#/adapter/form';
import type { OnActionClickFn, VxeTableGridOptions } from '#/adapter/vxe-table';
import type { ApiItem } from '#/api';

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

export function useColumns<T = ApiItem>(
  onActionClick: OnActionClickFn<T>,
): VxeTableGridOptions['columns'] {
  return [
    {
      field: 'name',
      title: $t('system.api.path'),
      treeNode: true,
    },
    {
      field: 'method',
      title: $t('system.api.method'),
    },
    {
      field: 'permission',
      title: $t('system.api.permission'),
    },
    {
      field: 'action',
      title: $t('system.role.operation'),
      cellRender: {
        attrs: {
          nameField: 'name',
          nameTitle: $t('system.role.name'),
          onClick: onActionClick,
        },
        name: 'CellOperation',
        options: [
          {
            text: $t('system.common.delete'),
            type: 'link',
            size: 'small',
            danger: true,
            code: 'delete',
            popConfirm: {
              title: $t('ui.actionMessage.deleteConfirm'),
            },
          },
        ],
      },
    },
  ];
}
