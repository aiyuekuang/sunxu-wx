import { getSunxuWxOptions, type SunxuWxBarcodeType } from "../../../host";

const currentRequests = new WeakMap<object, number>();
let nextRequestId = 0;

Component({
  properties: {
    text: { type: String, value: "" },
    type: { type: String, value: "code128" },
    label: { type: String, value: "" },
    width: { type: Number, value: 240 },
    height: { type: Number, value: 64 },
  },
  data: { imagePath: "", loading: false, failed: false },
  observers: {
    "text,type"() {
      if (currentRequests.has(this)) void this.load();
    },
  },
  lifetimes: {
    attached() {
      void this.load();
    },
    detached() {
      currentRequests.delete(this);
    },
  },
  methods: {
    async load() {
      const requestId = ++nextRequestId;
      currentRequests.set(this, requestId);
      const isCurrent = () => currentRequests.get(this) === requestId;
      const { text, type } = this.properties;
      this.setData({ imagePath: "", loading: Boolean(text), failed: false });
      if (!text) return;

      try {
        const { generateBarcode } = getSunxuWxOptions();
        if (!generateBarcode) throw new Error("Barcode generation is not configured");
        const response = await generateBarcode(text, type as SunxuWxBarcodeType);
        if (!isCurrent()) return;
        const base64 = response.replace(/^data:image\/png;base64,/, "");
        if (!base64) throw new Error("条码图片为空");

        const filePath = `${wx.env.USER_DATA_PATH}/sunxu-wx-barcode-${Date.now()}-${requestId}.png`;
        const fileSystem = wx.getFileSystemManager();
        await new Promise<void>((resolve, reject) => {
          fileSystem.writeFile({
            filePath,
            data: base64,
            encoding: "base64",
            success: () => resolve(),
            fail: reject,
          });
        });
        if (!isCurrent()) {
          fileSystem.unlink({ filePath, fail: () => {} });
          return;
        }
        this.setData({ imagePath: filePath, loading: false });
      } catch {
        if (isCurrent()) this.setData({ failed: true, loading: false });
      }
    },
    onPreview() {
      if (this.data.imagePath) wx.previewImage({ urls: [this.data.imagePath] });
    },
    onCopy() {
      wx.setClipboardData({ data: this.properties.text });
    },
  },
});
