Component({
  properties: {
    actions: { type: Array, value: [] }, count: { type: Number, value: 0 },
    busy: { type: Boolean, value: false }, variant: { type: String, value: 'sticky' },
  },
  methods: {
    onAction(event: { detail: unknown }) { this.triggerEvent('action', event.detail); },
    onClear() { this.triggerEvent('clear'); },
  },
});
