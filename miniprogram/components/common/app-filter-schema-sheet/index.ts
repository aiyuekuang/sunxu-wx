import { fieldView, type SchemaField, type SchemaValues } from '../UiSchema';

Component({
  properties: {
    visible: { type: Boolean, value: false },
    suspended: { type: Boolean, value: false },
    title: { type: String, value: '筛选' },
    fields: { type: Array, value: [] },
    values: { type: Object, value: {} },
    labels: { type: Object, value: {} },
    errors: { type: Object, value: {} },
    disabled: { type: Boolean, value: false },
    error: { type: String, value: '' },
  },
  data: { items: [] as Array<ReturnType<typeof fieldView> & { startValue: string; endValue: string }> },
  observers: { 'fields,values,labels,errors'() { this.refresh(); } },
  lifetimes: { attached() { this.refresh(); } },
  methods: {
    refresh() {
      const fields = this.properties.fields as SchemaField[];
      const values = this.properties.values as SchemaValues;
      const labels = this.properties.labels as Record<string, string>;
      const errors = this.properties.errors as Record<string, string>;
      this.setData({ items: fields.map(field => ({
        ...fieldView(field, values, labels, errors),
        error: errors[field.key] || (field.type === 'date_range' ? errors[field.startKey] || errors[field.endKey] || '' : ''),
        startValue: field.type === 'date_range' ? String(values[field.startKey] || '') : '',
        endValue: field.type === 'date_range' ? String(values[field.endKey] || '') : '',
      })) });
    },
    fieldChange(event: { detail: unknown }) { this.triggerEvent('fieldchange', event.detail); },
    dateChange(event: { currentTarget?: { dataset?: { key?: string } }; detail?: { value?: string } }) {
      const key = event.currentTarget?.dataset?.key;
      if (key && !this.properties.disabled) this.triggerEvent('fieldchange', { key, value: event.detail?.value || '' });
    },
    entityOpen(event: { detail: unknown }) { this.triggerEvent('entityopen', event.detail); },
    close() { this.triggerEvent('close'); },
    reset() { this.triggerEvent('reset'); },
    apply() { this.triggerEvent('apply'); },
  },
});
