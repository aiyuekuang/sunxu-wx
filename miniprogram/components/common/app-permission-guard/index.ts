import { getSunxuWxOptions, hasHostPermission } from "../../../host";

Component({
  properties: {
    allowed: { type: Boolean, value: true },
    permissions: { type: Array, value: [] },
    requiredPermissions: { type: Array, value: [] },
    fallbackMessage: { type: String, value: "暂无访问权限" },
    featureHiddenMessage: { type: String, value: "当前运营方案未展示此功能" },
    showFallback: { type: Boolean, value: true },
  },
  data: { permitted: false, deniedMessage: "暂无访问权限" },
  observers: { "allowed,permissions,requiredPermissions"() { this.refreshPermission(); } },
  lifetimes: { attached() { this.refreshPermission(); } },
  methods: {
    refreshPermission() {
      const { allowed, fallbackMessage, featureHiddenMessage } = this.properties;
      const permissions = this.properties.permissions as string[];
      const required = this.properties.requiredPermissions as string[];
      if (!permissions.length && !required.length) {
        this.setData({ permitted: allowed, deniedMessage: fallbackMessage });
        return;
      }
      const anyGranted = !permissions.length || permissions.some(hasHostPermission);
      const requiredGranted = required.every(hasHostPermission);
      const permitted = anyGranted && requiredGranted;
      const rawPermissions = new Set(getSunxuWxOptions().getGrantedPermissions?.());
      const hadCodes =
        (!permissions.length || permissions.some((code) => rawPermissions.has(code))) &&
        required.every((code) => rawPermissions.has(code));
      this.setData({ permitted, deniedMessage: hadCodes && !permitted ? featureHiddenMessage : fallbackMessage });
    },
  },
});
