Component({
  properties: {
    mode: { type: String, value: 'selector' },
    range: { type: Array, value: [] },
    rangeKey: { type: String, value: '' },
    value: { type: null, value: 0 },
    start: { type: String, value: '' },
    end: { type: String, value: '' },
    disabled: { type: Boolean, value: false },
  },
  methods: {
    onChange(event: { detail?: Record<string, unknown> }) {
      this.triggerEvent('change', event.detail || {});
    },
  },
});
