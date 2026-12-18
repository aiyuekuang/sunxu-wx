Component({
  properties: {
    value: { type: String, value: '' }, label: { type: String, value: '' },
    checked: { type: Boolean, value: false }, disabled: { type: Boolean, value: false },
    block: { type: Boolean, value: false }, borderless: { type: Boolean, value: true },
    icon: { type: String, value: 'rectangle' }, customIcon: { type: Boolean, value: false },
    controlClass: { type: String, value: '' }, iconClass: { type: String, value: '' },
    labelClass: { type: String, value: '' },
  },
  methods: {
    forwardChange(event: { detail: unknown }) { this.triggerEvent('change', event.detail); },
  },
});
