Component({
  properties: {
    startDate: { type: String, value: "" },
    endDate: { type: String, value: "" },
    disabled: { type: Boolean, value: false },
  },

  data: {
    visible: false,
    draftStartDate: "",
    draftEndDate: "",
    hasDate: false,
  },

  observers: {
    "startDate,endDate"(startDate: string, endDate: string) {
      this.setData({ hasDate: Boolean(startDate || endDate) });
    },
  },

  lifetimes: {
    attached() {
      this.setData({ hasDate: Boolean(this.properties.startDate || this.properties.endDate) });
    },
  },

  methods: {
    open() {
      if (this.properties.disabled) return;
      this.setData({
        visible: true,
        draftStartDate: this.properties.startDate,
        draftEndDate: this.properties.endDate,
      });
    },

    close() {
      this.setData({ visible: false });
    },

    changeStart(event: { detail?: { value?: string } }) {
      this.setData({ draftStartDate: event.detail?.value || "" });
    },

    changeEnd(event: { detail?: { value?: string } }) {
      this.setData({ draftEndDate: event.detail?.value || "" });
    },

    clear() {
      if (this.properties.disabled) return;
      this.setData({ visible: false, draftStartDate: "", draftEndDate: "" });
      this.triggerEvent("change", { startDate: "", endDate: "" });
    },

    confirm() {
      if (this.properties.disabled) return;
      const { draftStartDate, draftEndDate } = this.data;
      if (draftStartDate && draftEndDate && draftStartDate > draftEndDate) {
        wx.showToast({ title: "结束日期不能早于开始日期", icon: "none" });
        return;
      }
      this.setData({ visible: false });
      this.triggerEvent("change", { startDate: draftStartDate, endDate: draftEndDate });
    },
  },
});
