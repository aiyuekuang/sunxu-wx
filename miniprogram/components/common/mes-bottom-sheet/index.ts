Component({
  properties: {
    visible: { type: Boolean, value: false },
    title: { type: String, value: "筛选" },
    height: { type: String, value: "86vh" },
    maxHeight: { type: String, value: '90vh' },
    confirmColor: { type: String, value: '' },
    showFooter: { type: Boolean, value: false },
    showReset: { type: Boolean, value: true },
    resetText: { type: String, value: "重置" },
    confirmText: { type: String, value: "应用" },
    confirmDisabled: { type: Boolean, value: false },
    resetDisabled: { type: Boolean, value: false },
    cancelText: { type: String, value: "取消" },
    subtitle: { type: String, value: "" },
    confirmDisabledHint: { type: String, value: "" },
    closeDisabled: { type: Boolean, value: false },
    hasCustomFooter: { type: Boolean, value: false },
    busy: { type: Boolean, value: false },
  },
  data: { closeRequested: false },
  observers: {
    visible(value: boolean) {
      if (value) this.setData({ closeRequested: false });
    },
  },
  methods: {
    onVisibleChange(event: { detail?: { visible?: boolean } }) {
      if (event.detail?.visible === false && !this.properties.closeDisabled) {
        const requested = Boolean(this.data.closeRequested);
        if (!requested && this.properties.visible) this.triggerEvent('close');
        if (requested || this.properties.visible) this.triggerEvent('dismiss');
        this.setData({ closeRequested: false });
      }
    },
    onClose() {
      if (this.properties.closeDisabled) return;
      this.setData({ closeRequested: true });
      this.triggerEvent("close");
    },
    onReset() {
      if (this.properties.busy || this.properties.resetDisabled) return;
      this.triggerEvent("reset");
    },
    onConfirm() {
      if (this.properties.busy || this.properties.confirmDisabled) return;
      this.triggerEvent("confirm");
    },
    onCancel() {
      if (this.properties.busy || this.properties.closeDisabled) return;
      this.setData({ closeRequested: true });
      this.triggerEvent("cancel");
      this.triggerEvent("close");
    },
  },
});
