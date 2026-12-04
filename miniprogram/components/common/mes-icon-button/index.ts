Component({
  properties: {
    icon: { type: String, value: "" },
    label: { type: String, value: "" },
    iconSize: { type: String, value: "48rpx" },
    iconColor: { type: String, value: "" },
    size: { type: String, value: "regular" },
    active: { type: Boolean, value: false },
    disabled: { type: Boolean, value: false },
    actionKey: { type: String, value: "" },
    hasPopup: { type: String, value: "" },
    expanded: { type: Boolean, value: false },
    pressed: { type: Boolean, value: false },
  },
  methods: {
    onTap() {
      if (this.properties.disabled) return;
      this.triggerEvent("action", { key: this.properties.actionKey });
    },
  },
});
