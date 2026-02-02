import { ButtonProps } from 'ant-design-vue/es/button/buttonTypes';
import { PopConfirm } from 'ant-design-vue/es/popConfirm';
import { TooltipProps } from 'ant-design-vue/es/tooltip/Tooltip';

export interface ActionItem extends ButtonProps {
  onClick?: Fn;
  label?: string;
  color?: 'error' | 'success' | 'warning';
  icon?: string;
  popConfirm?: PopConfirm;
  disabled?: boolean;
  divider?: boolean;
  auth?: string | string[];
  ifShow?: ((action: ActionItem) => boolean) | boolean;
  tooltip?: string | TooltipProps;
}
