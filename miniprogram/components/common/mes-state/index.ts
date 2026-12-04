Component({
  properties: {
    kind: { type: String, value: 'empty' },
    message: { type: String, value: '' },
    variant: { type: String, value: 'card' },
    actionText: { type: String, value: '' },
    busy: { type: Boolean, value: false },
  },
  methods: {
    onAction(): void {
      this.triggerEvent('action');
    },
  },
});
