import { expandFields, fieldView, type SchemaField, type SchemaValues } from '../UiSchema';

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
  data: { items: [] as ReturnType<typeof fieldView>[] },
  observers: { 'fields,values,labels,errors'() { this.refresh(); } },
  lifetimes: { attached() { this.refresh(); } },
  methods: {
    refresh() {
      const fields = expandFields(this.properties.fields as SchemaField[]);
      const values = this.properties.values as SchemaValues;
      const labels = this.properties.labels as Record<string, string>;
      const errors = this.properties.errors as Record<string, string>;
      this.setData({ items: fields.map(field => fieldView(field, values, labels, errors)) });
    },
    fieldChange(event: { detail: unknown }) { this.triggerEvent('fieldchange', event.detail); },
    entityOpen(event: { detail: unknown }) { this.triggerEvent('entityopen', event.detail); },
    close() { this.triggerEvent('close'); },
    reset() { this.triggerEvent('reset'); },
    apply() { this.triggerEvent('apply'); },
  },
});
