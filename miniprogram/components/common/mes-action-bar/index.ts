Component({
  properties: {
    variant: { type: String, value: "sticky" },
    backgroundColor: { type: String, value: '' },
    borderTopColor: { type: String, value: '' },
    bottomInsetBase: { type: Number, value: 8 },
    includeSafeArea: { type: Boolean, value: true },
    customStyle: { type: String, value: '' },
  },
  data: { resolvedStyle: '' },
  observers: {
    'backgroundColor,borderTopColor,bottomInsetBase,includeSafeArea,customStyle'() {
      this.refreshStyle();
    },
  },
  lifetimes: { attached() { this.refreshStyle(); } },
  methods: {
    refreshStyle() {
      const styles: string[] = [];
      if (this.properties.backgroundColor) styles.push(`--mes-action-bar-background:${this.properties.backgroundColor}`);
      if (this.properties.borderTopColor) styles.push(`--mes-action-bar-border:${this.properties.borderTopColor}`);
      const base = Math.max(0, Number(this.properties.bottomInsetBase || 0) * 2);
      styles.push(`--mes-action-bar-bottom-padding:${this.properties.includeSafeArea ? `calc(env(safe-area-inset-bottom) + ${base}rpx)` : `${base}rpx`}`);
      if (this.properties.customStyle) styles.push(this.properties.customStyle);
      this.setData({ resolvedStyle: styles.join(';') });
    },
  },
});
