export interface PickerOption {
  label: string;
  value: string;
  /** 选项可见但不可选，用于解释当前业务不可用的配置项。 */
  disabled?: boolean;
  /** 选项不可选时展示给用户的原因。 */
  disabledReason?: string;
}
