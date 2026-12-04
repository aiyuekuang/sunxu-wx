Component({
  options: { virtualHost: true },
  properties: {
    value: { type: String, value: '' },
    placeholder: { type: String, value: '搜索' },
    buttonText: { type: String, value: '搜索' },
    mode: { type: String, value: 'submit' },
    disabled: { type: Boolean, value: false },
    loading: { type: Boolean, value: false },
    inline: { type: Boolean, value: false },
    showAction: { type: Boolean, value: false },
    appearance: { type: String, value: 'pill' },
    ariaLabel: { type: String, value: '搜索' },
  },
  data: {
    currentValue: '',
  },
  lifetimes: {
    attached() {
      this.setData({ currentValue: this.data.value || '' });
    },
  },
  observers: {
    value(value: string) {
      this.setData({ currentValue: value || '' });
    },
  },
  methods: {
    onInput(event: unknown): void {
      const detail = event && typeof event === 'object' && 'detail' in event ? event.detail : undefined;
      const value = detail && typeof detail === 'object' && 'value' in detail ? detail.value : '';
      const normalizedValue = typeof value === 'string' ? value : '';
      this.setData({ currentValue: normalizedValue });
      this.triggerEvent('input', { value: normalizedValue });
    },
    onConfirm(event: unknown): void {
      const detail = event && typeof event === 'object' && 'detail' in event ? event.detail : undefined;
      const value = detail && typeof detail === 'object' && 'value' in detail ? detail.value : '';
      const normalizedValue = typeof value === 'string' ? value : '';
      this.setData({ currentValue: normalizedValue });
      this.triggerEvent('input', { value: normalizedValue });
      if (this.data.mode !== 'instant') {
        this.triggerEvent('search', { value: normalizedValue });
      }
    },
    onSearch(): void {
      if (this.data.disabled || this.data.loading) return;
      this.triggerEvent('search', { value: this.data.currentValue || '' });
    },
    onClear(): void {
      this.setData({ currentValue: '' });
      this.triggerEvent('clear', { value: '' });
    },
  },
});
