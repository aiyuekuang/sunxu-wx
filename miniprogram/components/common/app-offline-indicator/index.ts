const listeners = new WeakMap<object, WechatMiniprogram.OnNetworkStatusChangeCallback>();

Component({
  data: { offline: false },
  lifetimes: {
    attached() {
      wx.getNetworkType({ success: (result) => this.setData({ offline: result.networkType === 'none' }) });
      const listener: WechatMiniprogram.OnNetworkStatusChangeCallback = (result) => {
        this.setData({ offline: !result.isConnected });
      };
      listeners.set(this, listener);
      wx.onNetworkStatusChange(listener);
    },
    detached() {
      const listener = listeners.get(this);
      if (listener) wx.offNetworkStatusChange(listener as unknown as WechatMiniprogram.OffNetworkStatusChangeCallback);
      listeners.delete(this);
    },
  },
  methods: { onRetry() { this.triggerEvent('retry'); } },
});
