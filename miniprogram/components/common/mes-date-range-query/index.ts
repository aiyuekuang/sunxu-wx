Component({
  properties: {
    startDate: { type: String, value: "" },
    endDate: { type: String, value: "" },
    startPlaceholder: { type: String, value: "开始日期" },
    endPlaceholder: { type: String, value: "结束日期" },
    /** 是否展示行内"查询"按钮；列表页自带查询/搜索区时关闭 */
    showButton: { type: Boolean, value: true },
    buttonText: { type: String, value: "查询" },
    disabled: { type: Boolean, value: false },
  },

  methods: {
    onStartChange(event: { detail?: { value?: string } }) {
      this.emitChange(event.detail?.value || "", this.properties.endDate);
    },

    onEndChange(event: { detail?: { value?: string } }) {
      this.emitChange(this.properties.startDate, event.detail?.value || "");
    },

    emitChange(startDate: string, endDate: string) {
      this.triggerEvent("change", { startDate, endDate });
    },

    onSearch() {
      if (this.properties.disabled) return;
      this.triggerEvent("search");
    },
  },
});
