export interface FilterOption {
  label: string;
  value: string;
}

export interface FilterConfig {
  key: string;
  label: string;
  options: FilterOption[];
  /** 是否参与筛选记忆，默认 true。设为 false 则该字段不会被保存/恢复 */
  persist?: boolean;
}

export interface DateRangeFilterConfig {
  type: 'date_range';
  key: string;
  label: string;
  /** 开始日期对应的参数名，如 'startDate' */
  startKey: string;
  /** 结束日期对应的参数名，如 'endDate' */
  endKey: string;
  /** 是否参与筛选记忆，默认 true。设为 false 则该字段不会被保存/恢复 */
  persist?: boolean;
}

export type AdvancedFilterConfig = FilterConfig | DateRangeFilterConfig;

export type FilterPlacement = 'tab' | 'quick' | 'advanced';

export interface OptionFilterConfig {
  key: string;
  label: string;
  options: FilterOption[];
  placement: FilterPlacement;
  /** tab 专用：是否可横向滚动，默认 false */
  scrollable?: boolean;
  /** tab 专用：是否自动补"全部"项，默认 true */
  includeAllOption?: boolean;
  /** 是否参与筛选记忆，默认 true。设为 false 则该字段不会被保存/恢复 */
  persist?: boolean;
}

export interface DateRangeListFilterConfig {
  type: 'date_range';
  key: string;
  label: string;
  startKey: string;
  endKey: string;
  placement: 'advanced';
  /** 是否参与筛选记忆，默认 true。设为 false 则该字段不会被保存/恢复 */
  persist?: boolean;
}

export type ListFilterConfig = OptionFilterConfig | DateRangeListFilterConfig;
