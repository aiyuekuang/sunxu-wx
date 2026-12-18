import { hasHostPermission } from "../../../host";

Component({
  properties: {
    label: { type: String, value: "新增" },
    bottomOffset: { type: String, value: "28px" },
    permission: { type: String, value: "" },
    visible: { type: Boolean, value: true },
  },
  data: { canShow: false },
  observers: {
    "label, permission, visible"(_label: string, permission: string, visible: boolean) {
      this.updateVisibility(permission, visible);
    },
  },
  lifetimes: {
    attached() {
      this.updateVisibility(this.properties.permission, this.properties.visible);
    },
  },
  methods: {
    updateVisibility(permission: string, visible: boolean) {
      this.setData({ canShow: visible !== false && (!permission || hasHostPermission(permission)) });
    },
    onClick() {
      const permission = String(this.properties.permission || "");
      if (this.properties.visible === false || (permission && !hasHostPermission(permission))) return;
      this.triggerEvent("action");
    },
  },
});
