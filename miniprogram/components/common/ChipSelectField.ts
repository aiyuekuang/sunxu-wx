export interface ChipOption {
  /** 选项值 */
  value: string;
  /** 显示文本 */
  label: string;
  /** 自定义颜色（选中时用于边框和背景色，如评级 A=绿/B=蓝） */
  color?: string;
}
