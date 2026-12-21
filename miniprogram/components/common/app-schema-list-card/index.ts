import { listCardView, type ListCardRecord, type ListCardSchema } from '../ListCardSchema';

Component({
  properties: {
    schema: { type: Object, value: {} }, record: { type: Object, value: {} },
    actions: { type: Array, value: [] }, pressable: { type: Boolean, value: false },
    disabled: { type: Boolean, value: false }, compact: { type: Boolean, value: false },
  },
  data: { view: null as ReturnType<typeof listCardView> | null },
  observers: { 'schema,record'() { this.refresh(); } },
  lifetimes: { attached() { this.refresh(); } },
  methods: {
    refresh() {
      this.setData({ view: listCardView(this.properties.schema as ListCardSchema, this.properties.record as ListCardRecord) });
    },
    stopTap() {},
    press() {
      if (this.properties.pressable && !this.properties.disabled) this.triggerEvent('press', { id: this.data.view?.id });
    },
    action(event: { detail?: { key?: string } }) {
      if (!this.properties.disabled) this.triggerEvent('action', { id: this.data.view?.id, key: event.detail?.key });
    },
  },
});
