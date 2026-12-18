import { expandFields, fieldView, type SchemaFormSection, type SchemaValues } from '../UiSchema';

Component({
  properties: {
    sections: { type: Array, value: [] },
    values: { type: Object, value: {} },
    labels: { type: Object, value: {} },
    errors: { type: Object, value: {} },
    disabled: { type: Boolean, value: false },
  },
  data: { items: [] as Array<{ key: string; title?: string; fields: ReturnType<typeof fieldView>[] }> },
  observers: { 'sections,values,labels,errors'() { this.refresh(); } },
  lifetimes: { attached() { this.refresh(); } },
  methods: {
    refresh() {
      const sections = this.properties.sections as SchemaFormSection[];
      const values = this.properties.values as SchemaValues;
      const labels = this.properties.labels as Record<string, string>;
      const errors = this.properties.errors as Record<string, string>;
      this.setData({ items: sections.map(section => ({
        ...section, fields: expandFields(section.fields).map(field => fieldView(field, values, labels, errors)),
      })) });
    },
    fieldChange(event: { detail: unknown }) { this.triggerEvent('fieldchange', event.detail); },
    entityOpen(event: { detail: unknown }) { this.triggerEvent('entityopen', event.detail); },
  },
});
