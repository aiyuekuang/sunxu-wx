import type { ListToolbarSchema, SchemaValues, SchemaSortValue } from '../UiSchema';

Component({
  properties: {
    schema: { type: Object, value: {} },
    values: { type: Object, value: {} },
    searchValue: { type: String, value: '' },
    sortValue: { type: Object, value: null },
    advancedCount: { type: Number, value: 0 },
    filterExpanded: { type: Boolean, value: false },
    sortActive: { type: Boolean, value: false },
    disabled: { type: Boolean, value: false },
  },
  data: {
    tabs: [] as Array<{ key: string; label: string }>,
    quickFilters: [] as Array<{ key: string; label: string; options: Array<{ value: string; label: string }> }>,
    quickValues: {} as Record<string, string>,
    activeTab: '',
    hasAdvanced: false,
    sortVisible: false,
    sortLabel: '',
  },
  observers: {
    'schema,values,sortValue'() { this.refresh(); },
    disabled(value: boolean) { if (value && this.data.sortVisible) this.setData({ sortVisible: false }); },
  },
  lifetimes: { attached() { this.refresh(); } },
  methods: {
    refresh() {
      const schema = this.properties.schema as ListToolbarSchema;
      const values = this.properties.values as SchemaValues;
      const filters = schema.filters || [];
      const tab = filters.find(filter => filter.placement === 'tab' && filter.type === 'option');
      const quick = filters.filter(filter => filter.placement === 'quick' && filter.type === 'option');
      const quickValues: Record<string, string> = {};
      for (const filter of quick) {
        const value = values[filter.key];
        if (typeof value === 'string' && value) quickValues[filter.key] = value;
      }
      const sort = this.properties.sortValue as SchemaSortValue | null;
      const sortOption = schema.sort?.find(option => option.key === sort?.orderBy);
      this.setData({
        tabs: tab?.type === 'option' ? tab.options.map(option => ({ key: option.value, label: option.label })) : [],
        activeTab: tab ? String(values[tab.key] ?? '') : '',
        quickFilters: quick.flatMap(filter => filter.type === 'option' ? [{ key: filter.key, label: filter.label, options: filter.options }] : []),
        quickValues,
        hasAdvanced: filters.some(filter => filter.placement === 'advanced'),
        sortLabel: sortOption && sort ? sortOption.label + '，' + (sort.orderDir === 'ASC' ? '升序' : '降序') : '默认排序',
      });
    },
    searchInput(event: { detail: unknown }) { if (!this.properties.disabled) this.triggerEvent('input', event.detail); },
    search(event: { detail: unknown }) { if (!this.properties.disabled) this.triggerEvent('search', event.detail); },
    clear(event: { detail: unknown }) { if (!this.properties.disabled) this.triggerEvent('clear', event.detail); },
    tabChange(event: { detail?: { value?: string } }) {
      if (this.properties.disabled) return;
      const tab = (this.properties.schema as ListToolbarSchema).filters?.find(filter => filter.placement === 'tab');
      if (tab) this.triggerEvent('tabchange', { key: tab.key, value: event.detail?.value || '' });
    },
    quickChange(event: { detail: unknown }) { if (!this.properties.disabled) this.triggerEvent('change', event.detail); },
    quickReset() { if (!this.properties.disabled) this.triggerEvent('reset'); },
    filterOpen() { if (!this.properties.disabled) this.triggerEvent('filteropen'); },
    sortOpen() { if (!this.properties.disabled) this.setData({ sortVisible: true }); },
    sortClose() { this.setData({ sortVisible: false }); },
    sortChange(event: { detail?: { value?: SchemaSortValue } }) {
      this.setData({ sortVisible: false });
      if (!this.properties.disabled && event.detail?.value) this.triggerEvent('sortchange', event.detail.value);
    },
  },
});
