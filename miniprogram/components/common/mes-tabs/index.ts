Component({
  properties: {
    items: { type: Array, value: [] },
    activeKey: { type: String, value: '' },
    fullBleed: { type: Boolean, value: false },
    disabled: { type: Boolean, value: false },
  },
  methods: {
    onSelect(event: unknown): void {
      if (this.properties.disabled) return;
      const detail = event && typeof event === 'object' && 'detail' in event ? event.detail : undefined;
      const key = detail && typeof detail === 'object' && 'value' in detail ? detail.value : '';
      this.triggerEvent('change', { key });
    },
  },
});
