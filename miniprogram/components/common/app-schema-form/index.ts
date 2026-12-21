import { fieldView, type SchemaFormSection, type SchemaValues } from '../UiSchema';

Component({
  properties: {
    sections: { type: Array, value: [] },
    values: { type: Object, value: {} },
    labels: { type: Object, value: {} },
    errors: { type: Object, value: {} },
    disabled: { type: Boolean, value: false },
  },
  data: { items: [] as Array<{ key: string; title?: string; fields: Array<ReturnType<typeof fieldView> & { startValue: string; endValue: string; startError: string; endError: string }> }> },
  observers: { 'sections,values,labels,errors'() { this.refresh(); } },
  lifetimes: { attached() { this.refresh(); } },
  methods: {
    refresh() {
      const sections = this.properties.sections as SchemaFormSection[];
      const values = this.properties.values as SchemaValues;
      const labels = this.properties.labels as Record<string, string>;
      const errors = this.properties.errors as Record<string, string>;
      this.setData({ items: sections.map(section => ({
        ...section, fields: section.fields.map(field => ({
          ...fieldView(field, values, labels, errors),
          startValue: field.type === 'date_range' ? String(values[field.startKey] ?? '') : '',
          endValue: field.type === 'date_range' ? String(values[field.endKey] ?? '') : '',
          startError: field.type === 'date_range' ? errors[field.startKey] || '' : '',
          endError: field.type === 'date_range' ? errors[field.endKey] || '' : '',
        })),
      })) });
    },
    dateChange(event: { currentTarget?: { dataset?: { key?: string } }; detail?: { value?: string } }) {
      const key = event.currentTarget?.dataset?.key;
      if (key && !this.properties.disabled) this.triggerEvent('fieldchange', { key, value: event.detail?.value || '' });
    },
    fieldChange(event: { detail: unknown }) { this.triggerEvent('fieldchange', event.detail); },
    entityOpen(event: { detail: unknown }) { this.triggerEvent('entityopen', event.detail); },
  },
});
