import { listCardView, type ListCardRecord, type ListCardSchema, type DocumentAction } from '../ListCardSchema';

Component({
  options: { multipleSlots: true },
  properties: {
    schema: { type: Object, value: {} }, record: { type: Object, value: {} },
    actions: { type: Array, value: [] }, pressable: { type: Boolean, value: false },
    disabled: { type: Boolean, value: false }, compact: { type: Boolean, value: false },
    accessibilityLabel: { type: String, value: '' }, accessibilityHint: { type: String, value: '' },
  },
  data: {
    view: null as ReturnType<typeof listCardView> | null,
    visibleActions: [] as DocumentAction[], moreActions: [] as DocumentAction[], moreVisible: false,
  },
  observers: {
    'schema,record'() { this.refresh(); },
    actions() { this.refreshActions(); },
    disabled(value: boolean) { if (value) this.setData({ moreVisible: false }); },
  },
  lifetimes: { attached() { this.refresh(); this.refreshActions(); } },
  methods: {
    refresh() {
      this.setData({ view: listCardView(this.properties.schema as ListCardSchema, this.properties.record as ListCardRecord) });
    },
    refreshActions() {
      const actions = this.properties.actions as DocumentAction[];
      this.setData({
        visibleActions: actions.length > 3 ? actions.slice(0, 2) : actions,
        moreActions: actions.length > 3 ? actions.slice(2) : [],
        moreVisible: false,
      });
    },
    stopTap() {},
    press() {
      if (this.properties.pressable && !this.properties.disabled) this.triggerEvent('press', { id: this.data.view?.id });
    },
    openMore() { if (!this.properties.disabled) this.setData({ moreVisible: true }); },
    closeMore() { this.setData({ moreVisible: false }); },
    action(event: { currentTarget?: { dataset?: { key?: string } } }) {
      const key = event.currentTarget?.dataset?.key;
      const action = (this.properties.actions as DocumentAction[]).find(item => item.key === key);
      if (!this.properties.disabled && action && !action.disabled) {
        this.setData({ moreVisible: false });
        this.triggerEvent('action', { id: this.data.view?.id, key });
      }
    },
  },
});
