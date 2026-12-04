import { getStatusBarHeight } from "../../../utils/system-info";

Component({
  data: { statusBarHeight: getStatusBarHeight() },
  properties: {
    title: { type: String, value: "" },
    showBack: { type: Boolean, value: true },
    rightLabel: { type: String, value: "" },
    rightIcon: { type: String, value: "" },
    border: { type: Boolean, value: true },
    noBorder: { type: Boolean, value: false },
    noSafeArea: { type: Boolean, value: false },
    nativeBack: { type: Boolean, value: false },
  },
  lifetimes: {
    attached() { this.setData({ statusBarHeight: getStatusBarHeight() }); },
  },
  methods: {
    back() { if (this.properties.nativeBack && getCurrentPages().length > 1) wx.navigateBack(); else this.triggerEvent("back"); },
    right() { this.triggerEvent("right"); },
  },
});
