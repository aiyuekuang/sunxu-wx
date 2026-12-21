export interface MiniFilterOption {
  value?: string;
  key?: string;
  label: string;
}

export interface MiniQuickFilter {
  key: string;
  label: string;
  options: MiniFilterOption[];
}

export interface MiniQuickEntityFilter {
  key: string;
  label: string;
  value?: string;
}

export interface MiniQuickAction {
  key: string;
  label: string;
  icon: string;
  active?: boolean;
}

type FilterValues = Record<string, string | undefined>;

interface FilterTapEvent {
  currentTarget: {
    dataset: {
      key?: string;
      value?: string;
    };
  };
}

Component({
  options: {
    styleIsolation: "apply-shared",
  },
  properties: {
    tabs: { type: Array, value: [] },
    activeTab: { type: String, value: "" },
    quickFilters: { type: Array, value: [] },
    customFilters: { type: Array, value: [] },
    actions: { type: Array, value: [] },
    disabled: { type: Boolean, value: false },
    values: { type: Object, value: {} },
    showReset: { type: Boolean, value: true },
    fullBleed: { type: Boolean, value: false },
  },

  data: {
    tabItems: [] as Array<{ key: string; label: string }>,
    quickFilterItems: [] as Array<MiniQuickFilter & { selectedLabel?: string }>,
    panelVisible: false,
    activeFilterKey: "",
    activeFilterLabel: "",
    activeOptions: [] as MiniFilterOption[],
    activeValue: "",
    hasActiveFilters: false,
  },

  observers: {
    disabled(value: boolean) {
      if (value && this.data.panelVisible) this.setData({ panelVisible: false });
    },
    tabs(tabs: MiniFilterOption[]) {
      this.setData({ tabItems: (tabs || []).map((tab) => ({ key: tab.key ?? tab.value ?? '', label: tab.label })) });
    },
    "values, customFilters"(values: FilterValues, customFilters: MiniQuickEntityFilter[]) {
      const hasValue = Object.values(values || {}).some((value) => Boolean(value));
      const hasCustomValue = (customFilters || []).some((item) => Boolean(item.value));
      const filters = this.properties.quickFilters as MiniQuickFilter[];
      this.setData({
        hasActiveFilters: hasValue || hasCustomValue,
        quickFilterItems: (filters || []).map((filter) => ({
          ...filter,
          selectedLabel: filter.options.find((option) => option.value === values?.[filter.key])?.label,
        })),
      });
    },
    quickFilters(filters: MiniQuickFilter[]) {
      const values = this.properties.values as FilterValues;
      this.setData({
        quickFilterItems: (filters || []).map((filter) => ({
          ...filter,
          selectedLabel: filter.options.find((option) => option.value === values?.[filter.key])?.label,
        })),
      });
    },
  },

  lifetimes: {
    attached() {
      const tabs = this.properties.tabs as MiniFilterOption[];
      this.setData({ tabItems: (tabs || []).map((tab) => ({ key: tab.key ?? tab.value ?? '', label: tab.label })) });
      const values = this.properties.values as FilterValues;
      const customFilters = this.properties.customFilters as MiniQuickEntityFilter[];
      const quickFilters = this.properties.quickFilters as MiniQuickFilter[];
      this.setData({
        hasActiveFilters: Object.values(values || {}).some((value) => Boolean(value)) ||
          (customFilters || []).some((item) => Boolean(item.value)),
        quickFilterItems: (quickFilters || []).map((filter) => ({
          ...filter,
          selectedLabel: filter.options.find((option) => option.value === values?.[filter.key])?.label,
        })),
      });
    },
  },

  methods: {
    onMesTabsChange(event: { detail?: { key?: string } }) {
      if (this.properties.disabled) return;
      const value = event.detail?.key;
      if (value === undefined) return;
      this.triggerEvent("tabchange", { value });
    },

    openCustomFilter(event: FilterTapEvent) {
      if (this.properties.disabled) return;
      const key = event.currentTarget.dataset.key;
      if (key) this.triggerEvent("quickaction", { key });
    },

    clearCustomFilterAction(event: { detail?: { key?: string } }) {
      if (this.properties.disabled) return;
      const key = event.detail?.key;
      if (key) this.triggerEvent("quickclear", { key });
    },

    onToolbarAction(event: { detail?: { key?: string } }) {
      if (this.properties.disabled) return;
      if (event.detail?.key) this.triggerEvent("action", { key: event.detail.key });
    },

    openQuickFilter(event: FilterTapEvent) {
      if (this.properties.disabled) return;
      const key = event.currentTarget.dataset.key;
      if (!key) return;

      const filters = this.properties.quickFilters as MiniQuickFilter[];
      const filter = filters.find((item) => item.key === key);
      if (!filter) return;

      const values = this.properties.values as FilterValues;
      this.setData({
        panelVisible: true,
        activeFilterKey: filter.key,
        activeFilterLabel: filter.label,
        activeOptions: filter.options,
        activeValue: values[filter.key] || "",
      });
    },

    selectQuickOption(event: FilterTapEvent) {
      if (this.properties.disabled) return;
      const value = event.currentTarget.dataset.value;
      const key = this.data.activeFilterKey as string;
      if (!key || value === undefined) return;

      const activeValue = this.data.activeValue as string;
      const nextValue = activeValue === value ? "" : value;
      this.setData({ panelVisible: false, activeValue: nextValue });
      this.triggerEvent("change", {
        key,
        value: nextValue || undefined,
      });
    },

    closePanel() {
      this.setData({ panelVisible: false });
    },

    stopPropagation() {
      // 阻止点击筛选面板内容时关闭面板。
    },

    resetFilters() {
      if (this.properties.disabled) return;
      this.setData({ panelVisible: false, activeValue: "" });
      this.triggerEvent("reset");
    },
  },
});
