import { expandFields, fieldView, type SchemaFormSection, type SchemaValues } from '../UiSchema';

Component({
  properties: {
    sections: { type: Array, value: [] },
    values: { type: Object, value: {} },
    labels: { type: Object, value: {} },
    errors: { type: Object, value: {} },
    disabled: { type: Boolean, value: false },
    focusedKey: { type: String, value: '' },
  },
  data: { items: [] as Array<{ key: string; title?: string; fields: ReturnType<typeof fieldView>[] }> },
  observers: {
    'sections'() { this.refresh(); },
    'values,labels,errors'() { this.refreshValues(); },
  },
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
    refreshValues() {
      const sections = this.properties.sections as SchemaFormSection[];
      const values = this.properties.values as SchemaValues;
      const labels = this.properties.labels as Record<string, string>;
      const errors = this.properties.errors as Record<string, string>;
      const patch: Record<string, unknown> = {};
      for (let i = 0; i < sections.length; i++) {
        const fields = expandFields(sections[i].fields);
        const current = this.data.items[i]?.fields;
        if (!current || current.length !== fields.length) { this.refresh(); return; }
        for (let j = 0; j < fields.length; j++) {
          const next = fieldView(fields[j], values, labels, errors);
          if (current[j].key !== next.key) { this.refresh(); return; }
          for (const key of ['value', 'displayLabel', 'error'] as const) {
            const value = next[key] ?? null;
            if ((current[j][key] ?? null) !== value) patch[`items[${i}].fields[${j}].${key}`] = value;
          }
        }
      }
      if (Object.keys(patch).length) this.setData(patch);
    },
    fieldFocus(event: { detail: unknown }) { this.triggerEvent('fieldfocus', event.detail); },
    fieldChange(event: { detail: unknown }) { this.triggerEvent('fieldchange', event.detail); },
    fieldConfirm(event: { detail: unknown }) { this.triggerEvent('fieldconfirm', event.detail); },
    fieldBlur(event: { detail: unknown }) { this.triggerEvent('fieldblur', event.detail); },
    entityOpen(event: { detail: unknown }) { this.triggerEvent('entityopen', event.detail); },
  },
});
