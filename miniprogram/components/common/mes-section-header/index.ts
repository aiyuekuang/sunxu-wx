import { hasHostPermission } from "../../../host";

Component({
  properties: {
    title: { type: String, value: "" },
    subtitle: { type: String, value: "" },
    caption: { type: String, value: "" },
    variant: { type: String, value: "section" },
    compact: { type: Boolean, value: false },
    count: { type: Number, value: 0 },
    actionText: { type: String, value: "" },
    actionPermission: { type: String, value: "" },
    actionLoading: { type: Boolean, value: false },
    actionSize: { type: String, value: "compact" },
    badgeText: { type: String, value: "" },
    badgeTone: { type: String, value: "normal" },
  },

  data: { canShowAction: false },

  observers: {
    actionPermission() { this.refreshActionVisibility(); },
  },
  lifetimes: {
    attached() { this.refreshActionVisibility(); },
  },

  methods: {
    refreshActionVisibility() {
      const permission = this.properties.actionPermission;
      this.setData({ canShowAction: !permission || hasHostPermission(permission) });
    },
    handleAction() {
      const permission = this.properties.actionPermission;
      if (permission && !hasHostPermission(permission)) return;
      this.triggerEvent("action");
    },
  },
});
