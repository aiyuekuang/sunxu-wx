Component({
  externalClasses: ['custom-class'],
  properties: {
    value: { type: String, value: '' },
    type: { type: String, value: 'text' },
    placeholder: { type: String, value: '' },
    disabled: { type: Boolean, value: false },
    password: { type: Boolean, value: false },
    focus: { type: Boolean, value: false },
    confirmType: { type: String, value: 'done' },
    adjustPosition: { type: Boolean, value: true },
    cursorSpacing: { type: Number, value: 0 },
    ariaLabel: { type: String, value: '' },
    name: { type: String, value: '' },
  },
  methods: {
    onInput(event: { detail: unknown }) { this.triggerEvent('input', event.detail); },
    onConfirm(event: { detail: unknown }) { this.triggerEvent('confirm', event.detail); },
    onBlur(event: { detail: unknown }) { this.triggerEvent('blur', event.detail); },
  },
});
