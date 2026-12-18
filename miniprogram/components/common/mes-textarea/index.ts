Component({
  externalClasses: ['custom-class'],
  properties: {
    value: { type: String, value: '' },
    placeholder: { type: String, value: '' },
    disabled: { type: Boolean, value: false },
    maxlength: { type: Number, value: 140 },
  },
  methods: {
    onInput(event: { detail: unknown }) { this.triggerEvent('input', event.detail); },
  },
});
