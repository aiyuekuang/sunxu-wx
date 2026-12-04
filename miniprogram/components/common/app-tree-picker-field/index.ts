Component({
  properties: {
    label: { type: String, value: '' },
    value: { type: String, value: '' },
    displayValue: { type: String, value: '' },
    nodes: { type: Array, value: [] },
    data: { type: Array, value: [] },
    required: { type: Boolean, value: false },
    disabled: { type: Boolean, value: false },
    disabledReason: { type: String, value: '' },
    placeholder: { type: String, value: '请选择' },
    title: { type: String, value: '选择' },
    selectedId: { type: String, value: '' },
    excludeId: { type: String, value: '' },
    allowSelectParent: { type: Boolean, value: false },
    loading: { type: Boolean, value: false },
    error: { type: String, value: '' },
    clearable: { type: Boolean, value: false },
    customStyle: { type: String, value: '' },
  },
  data: { visible: false, resolvedLabel: '' },
  observers: {
    'value,displayValue,nodes,data'() {
      this.refreshLabel();
    },
  },
  lifetimes: {
    attached() {
      this.refreshLabel();
    },
  },
  methods: {
    refreshLabel() {
      const explicit = String(this.properties.displayValue || '');
      const selectedId = String(this.properties.selectedId || this.properties.value || '');
      const flatten = (nodes: Array<Record<string, unknown>>): Array<Record<string, unknown>> => nodes.flatMap((node) => [
        node,
        ...flatten((node.children || []) as Array<Record<string, unknown>>),
      ]);
      const nodes = (this.properties.nodes?.length ? this.properties.nodes : this.properties.data || []) as Array<Record<string, unknown>>;
      const selected = flatten(nodes).find((node) => String(node.id ?? node.key ?? '') === selectedId);
      this.setData({ resolvedLabel: explicit || String(selected?.label || selected?.name || '') });
    },
    open() {
      if (this.properties.disabled) return;
      this.setData({ visible: true });
      this.triggerEvent('open', { value: this.properties.value, selectedId: this.properties.selectedId || this.properties.value });
    },
    close() {
      this.setData({ visible: false });
    },
    select(event: { detail?: { value?: Record<string, unknown> } }) {
      const node = event.detail?.value;
      if (!node) return;
      const id = String(node.id ?? node.key ?? '');
      const label = String(node.label || node.name || '');
      this.setData({ visible: false, resolvedLabel: label });
      this.triggerEvent('select', { id, name: label, node });
    },
    clear() {
      if (this.properties.disabled || !this.properties.clearable) return;
      this.triggerEvent('clear', { value: this.properties.value, selectedId: this.properties.selectedId || this.properties.value });
    },
    retry() {
      this.triggerEvent('retry');
    },
  },
});
