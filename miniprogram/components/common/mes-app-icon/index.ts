import { APP_ICON_CODEPOINTS } from "../../../types/app-icon-glyphs";

const ICON_ALIASES: Readonly<Record<string, string>> = {
  "info-circle": "information-circle-outline",
  "error-circle": "alert-circle-outline",
  "check-circle": "checkmark-circle-outline",
  notification: "notifications-outline",
  search: "search-outline",
  "chevron-right": "chevron-forward",
  "chevron-left": "chevron-back",
  filter: "filter-outline",
  minus: "remove-outline",
  more: "ellipsis-horizontal",
  scan: "scan-outline",
  browse: "eye-outline",
  "browse-off": "eye-off-outline",
};

Component({
  properties: {
    icon: { type: String, value: "" },
    name: { type: String, value: "" },
    size: { type: String, value: "36rpx" },
    color: { type: String, value: "#1677ff" },
    ariaLabel: { type: String, value: "" },
    ariaHidden: { type: Boolean, value: true },
  },

  observers: {
    "icon,name"(icon: string, name: string) {
      this.resolveGlyph(icon || name);
    },
  },

  lifetimes: {
    attached() {
      const { icon, name } = this.properties;
      this.resolveGlyph(icon || name);
    },
  },

  methods: {
    resolveGlyph(iconName: string) {
      const canonicalName = ICON_ALIASES[iconName] || iconName;
      const codepoint = APP_ICON_CODEPOINTS[canonicalName as keyof typeof APP_ICON_CODEPOINTS];
      this.setData({ glyph: codepoint ? String.fromCharCode(codepoint) : "" });
    },
  },
});
