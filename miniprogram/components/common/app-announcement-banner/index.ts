const announcementTimers = new WeakMap<object, ReturnType<typeof setInterval>>();

Component({
  properties: { items: { type: Array, value: [] }, interval: { type: Number, value: 4000 } },
  data: { index: 0, visible: true },
  observers: { 'items,interval'() { this.start(); } },
  lifetimes: { attached() { this.start(); }, detached() { this.stop(); } },
  pageLifetimes: { show() { this.setData({ visible: true }); this.start(); }, hide() { this.setData({ visible: false }); this.stop(); } },
  methods: {
    start() {
      this.stop();
      const count = this.properties.items.length;
      if (count < 2) return;
      announcementTimers.set(this, setInterval(() => {
        if (this.data.visible) this.setData({ index: (this.data.index + 1) % count });
      }, Math.max(2000, this.properties.interval)));
    },
    stop() {
      const timer = announcementTimers.get(this);
      if (timer) clearInterval(timer);
      announcementTimers.delete(this);
    },
    onTap() {
      const item = this.properties.items[this.data.index];
      this.triggerEvent("select", { item, index: this.data.index });
    },
  },
});
