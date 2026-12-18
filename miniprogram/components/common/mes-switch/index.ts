Component({
  externalClasses: ['custom-class'],
  properties: {
    checked: { type: Boolean, value: false },
    disabled: { type: Boolean, value: false },
    ariaLabel: { type: String, value: '' },
  },
  methods: {
    onChange(event: { detail: unknown }) { this.triggerEvent('change', event.detail); },
  },
});
