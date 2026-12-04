Component({
  properties: {
    label: { type: String, value: '' },
    required: { type: Boolean, value: false },
    hint: { type: String, value: '' },
    error: { type: String, value: '' },
    help: { type: String, value: '' },
    variant: { type: String, value: 'default' },
    first: { type: Boolean, value: false },
  },
  methods: {
    onHelp() {
      if (this.properties.help) this.triggerEvent('help', { message: this.properties.help, label: this.properties.label });
    },
  },
});
