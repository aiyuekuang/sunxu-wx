Component({
  properties: {
    items: { type: Array, value: [] },
    activeKey: { type: String, value: '' },
    fullBleed: { type: Boolean, value: false },
    variant: { type: String, value: 'tag' },
    disabled: { type: Boolean, value: false },
  },
  methods: {
    onSelect(event: unknown): void {
      const detail = event && typeof event === 'object' && 'detail' in event ? event.detail : undefined;
      const key = detail && typeof detail === 'object' && 'value' in detail ? detail.value : '';
      const items = this.properties.items as Array<{ key: string | number; disabled?: boolean }>;
      if (this.properties.disabled || !items.some((item) => String(item.key) === String(key) && !item.disabled)) return;
      this.triggerEvent('change', { key });
    },
  },
});
