import { getSunxuWxOptions } from "../../../host";

Component({
  data: { displayLabel: "", displayTone: "default", customStyle: "", sizeClass: "" },
  properties: {
    label: { type: String, value: "" },
    tone: { type: String, value: "default" },
    variant: { type: String, value: "" },
    color: { type: String, value: "" },
    bg: { type: String, value: "" },
    size: { type: String, value: "md" },
  },
  observers: {
    "label,tone,variant,color,bg,size"() {
      this.refreshPresentation();
    },
  },
  lifetimes: {
    attached() {
      this.refreshPresentation();
    },
  },
  methods: {
    refreshPresentation() {
      const requestedTone = this.properties.variant || this.properties.tone || "default";
      const tone = requestedTone === "normal" ? "default" : requestedTone;
      const displayTone = tone === "info" ? "primary" : tone === "error" ? "danger" : tone;
      const styles: string[] = [];
      if (this.properties.color) styles.push(`color:${this.properties.color}`);
      if (this.properties.bg) styles.push(`background-color:${this.properties.bg}`);
      const label = this.properties.label;
      const { formatStatusLabel } = getSunxuWxOptions();
      this.setData({
        displayLabel: formatStatusLabel?.(label) ?? label,
        displayTone,
        customStyle: styles.join(";"),
        sizeClass: this.properties.size === "sm" ? "mes-badge--small" : "",
      });
    },
  },
});
