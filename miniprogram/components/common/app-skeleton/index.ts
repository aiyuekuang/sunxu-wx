// Presets describe reusable shapes; callers can supply rows for other layouts.
const presets: Record<string, object[]> = {
  text: [
    { type: 'text', width: '100%', height: '24rpx' },
    { type: 'text', width: '82%', height: '24rpx' },
    { type: 'text', width: '64%', height: '24rpx' },
  ],
  card: [
    { type: 'text', width: '42%', height: '30rpx' },
    { type: 'rect', width: '100%', height: '92rpx' },
    { type: 'text', width: '78%', height: '24rpx' },
    { type: 'text', width: '55%', height: '24rpx' },
  ],
  chart: [
    { type: 'text', width: '42%', height: '30rpx' },
    { type: 'rect', width: '100%', height: '88rpx' },
    { type: 'rect', width: '100%', height: '180rpx' },
    { type: 'text', width: '65%', height: '24rpx' },
  ],
  list: [
    { type: 'text', width: '76%', height: '28rpx' },
    { type: 'text', width: '52%', height: '22rpx' },
    { type: 'text', width: '68%', height: '28rpx' },
    { type: 'text', width: '45%', height: '22rpx' },
  ],
};

Component({
  properties: {
    loading: { type: Boolean, value: true },
    preset: { type: String, value: 'text' },
    rows: { type: Array, value: [] },
    animation: { type: String, value: 'gradient' },
    label: { type: String, value: '加载中' },
  },
  data: { effectiveRows: presets.text },
  observers: {
    'preset, rows'(preset: string, rows: object[]) {
      this.setData({ effectiveRows: rows.length ? rows : (presets[preset] || presets.text) });
    },
  },
});
