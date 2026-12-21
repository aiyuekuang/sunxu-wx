Component({
  properties: {
    options: { type: Array, value: [] }, value: { type: null, value: '' },
    multiple: { type: Boolean, value: false }, disabled: { type: Boolean, value: false },
    maxInline: { type: Number, value: 8 }, appearance: { type: String, value: 'outline' },
  },
  data: { visibleOptions: [] as Array<Record<string, unknown>> },
  observers: { 'options,value,multiple'() { this.refresh(); } },
  lifetimes: { attached() { this.refresh(); } },
  methods: {
    refresh() {
      const values = Array.isArray(this.properties.value) ? this.properties.value.map(String) : [String(this.properties.value ?? '')];
      this.setData({ visibleOptions: this.properties.options.map((item: Record<string, unknown>) => ({
        ...item, selected: values.includes(String(item.value ?? item.id ?? '')),
      })) });
    },
    select(event: { currentTarget?: { dataset?: { value?: string } } }) {
      if (this.properties.disabled) return;
      const value = String(event.currentTarget?.dataset?.value ?? '');
      const current = Array.isArray(this.properties.value) ? this.properties.value.map(String) : [String(this.properties.value ?? '')];
      const next = this.properties.multiple ? current.includes(value) ? current.filter(item => item !== value) : [...current, value] : [value];
      this.triggerEvent('change', { value: this.properties.multiple ? next : next[0], values: next });
    },
  },
});
