const toastTimers = new WeakMap<object, ReturnType<typeof setTimeout>>();
Component({
 properties: { visible: { type: Boolean, value: false }, title: { type: String, value: "" }, message: { type: String, value: "" }, variant: { type: String, value: "info" }, duration: { type: Number, value: 2600 }, dismissible: { type: Boolean, value: true } },
 observers: { visible(value: boolean) { if (value) this.scheduleDismiss(); else this.clearDismiss(); } },
 lifetimes: { detached() { this.clearDismiss(); } },
 methods: { scheduleDismiss() { this.clearDismiss(); if (this.properties.duration > 0) toastTimers.set(this, setTimeout(() => { this.triggerEvent("dismiss"); }, this.properties.duration)); }, clearDismiss() { const timer = toastTimers.get(this); if (timer) clearTimeout(timer); toastTimers.delete(this); }, onTap() { this.triggerEvent("action"); }, onClose() { this.clearDismiss(); this.triggerEvent("dismiss"); } },
});
