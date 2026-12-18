Component({
  properties: {
    title: { type: String, value: '' }, note: { type: String, value: '' },
    bordered: { type: Boolean, value: false }, hover: { type: Boolean, value: false },
    ariaRole: { type: String, value: '' }, ariaLabel: { type: String, value: '' },
  },
  methods: {
    forwardClick(event: { detail: unknown }) { this.triggerEvent('click', event.detail); },
  },
});
