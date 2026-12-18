Component({
  externalClasses: ['custom-class'],
  properties: {
    native: { type: Boolean, value: false },
    nativeType: { type: String, value: 'default' },
    nativeSize: { type: String, value: 'default' },
    hoverClass: { type: String, value: 'button-hover' },
    ariaPressed: { type: Boolean, value: false },
    label: { type: String, value: '' },
    theme: { type: String, value: 'default' },
    variant: { type: String, value: 'outline' },
    size: { type: String, value: 'medium' },
    shape: { type: String, value: 'round' },
    block: { type: Boolean, value: false },
    disabled: { type: Boolean, value: false },
    loading: { type: Boolean, value: false },
    active: { type: Boolean, value: false },
    buttonClass: { type: String, value: '' },
    ariaLabel: { type: String, value: '' },
  },
  methods: {
    onLongPress(event: { detail: unknown }): void { this.triggerEvent('longpress', event.detail); },
    onTap(event: unknown): void {
      const detail = event && typeof event === 'object' && 'detail' in event ? event.detail : undefined;
      this.triggerEvent('tap', detail);
    },
  },
});
