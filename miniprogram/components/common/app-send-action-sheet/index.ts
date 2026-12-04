Component({
  properties: {
    visible: { type: Boolean, value: false },
    title: { type: String, value: '发送' },
    subtitle: { type: String, value: '' },
    options: { type: Array, value: [] },
    selectedKey: { type: String, value: '' },
    payload: { type: Object, value: null },
    busy: { type: Boolean, value: false },
    loading: { type: Boolean, value: false },
    loadingText: { type: String, value: '正在加载发送方式…' },
    emptyText: { type: String, value: '暂无可用发送方式' },
    confirmText: { type: String, value: '确认发送' },
    messageContent: { type: String, value: '' },
    messageBoxTitle: { type: String, value: '发送文案' },
  },
  data: {
    displayOptions: [] as Array<Record<string, unknown>>,
    displaySelectedKey: '',
  },
  observers: {
    'options,selectedKey'() {
      this.refresh();
    },
  },
  lifetimes: {
    attached() {
      this.refresh();
    },
  },
  methods: {
    refresh() {
      const options = (this.properties.options || []) as Array<Record<string, unknown>>;
      const selectedKey = String(this.properties.selectedKey || '');
      this.setData({
        displaySelectedKey: selectedKey,
        displayOptions: options.map((option) => {
          const key = String(option.key ?? option.channel ?? option.value ?? '');
          return { ...option, _key: key, _selected: key === selectedKey };
        }),
      });
    },
    choose(event: { currentTarget?: { dataset?: { key?: string } } }) {
      if (this.properties.busy || this.properties.loading) return;
      const key = String(event.currentTarget?.dataset?.key || '');
      this.setData({
        displaySelectedKey: key,
        displayOptions: (this.data.displayOptions as Array<Record<string, unknown>>).map((option) => ({
          ...option,
          _selected: String(option._key || '') === key,
        })),
      });
      this.triggerEvent('select', { key });
    },
    close() {
      this.triggerEvent('close');
    },
    confirm() {
      const key = String(this.data.displaySelectedKey || '');
      if (!this.properties.busy && !this.properties.loading && key) {
        this.triggerEvent('confirm', { key, payload: this.properties.payload });
      }
    },
  },
});
