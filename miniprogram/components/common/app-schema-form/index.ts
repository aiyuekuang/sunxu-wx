import { fieldView, type SchemaFormSection, type SchemaValues } from '../UiSchema';

Component({
  properties: {
    sections: { type: Array, value: [] },
    values: { type: Object, value: {} },
    labels: { type: Object, value: {} },
    errors: { type: Object, value: {} },
    disabled: { type: Boolean, value: false },
    focusedKey: { type: String, value: '' },
  },
  data: { items: [] as Array<{ key: string; title?: string; fields: Array<ReturnType<typeof fieldView> & { startValue: string; endValue: string; startError: string; endError: string }> }> },
  observers: {
    sections() { this.refresh(); },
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
        ...section, fields: section.fields.map(field => ({
          ...fieldView(field, values, labels, errors),
          startValue: field.type === 'date_range' ? String(values[field.startKey] ?? '') : '',
          endValue: field.type === 'date_range' ? String(values[field.endKey] ?? '') : '',
          startError: field.type === 'date_range' ? errors[field.startKey] || '' : '',
          endError: field.type === 'date_range' ? errors[field.endKey] || '' : '',
        })),
      })) });
    },
    refreshValues() {
      const sections = this.properties.sections as SchemaFormSection[];
      const values = this.properties.values as SchemaValues;
      const labels = this.properties.labels as Record<string, string>;
      const errors = this.properties.errors as Record<string, string>;
      const patch: Record<string, unknown> = {};
      for (let i = 0; i < sections.length; i++) {
        const current = this.data.items[i]?.fields;
        if (!current || current.length !== sections[i].fields.length) { this.refresh(); return; }
        for (let j = 0; j < current.length; j++) {
          const field = sections[i].fields[j];
          const next = {
            ...fieldView(field, values, labels, errors),
            startValue: field.type === 'date_range' ? String(values[field.startKey] ?? '') : '',
            endValue: field.type === 'date_range' ? String(values[field.endKey] ?? '') : '',
            startError: field.type === 'date_range' ? errors[field.startKey] || '' : '',
            endError: field.type === 'date_range' ? errors[field.endKey] || '' : '',
          };
          if (current[j].key !== next.key) { this.refresh(); return; }
          for (const key of ['value', 'displayLabel', 'error', 'startValue', 'endValue', 'startError', 'endError'] as const) {
            if ((current[j][key] ?? null) !== (next[key] ?? null)) patch[`items[${i}].fields[${j}].${key}`] = next[key] ?? null;
          }
        }
      }
      if (Object.keys(patch).length) this.setData(patch);
    },
    fieldFocus(event: { detail: unknown }) { this.triggerEvent('fieldfocus', event.detail); },
    fieldConfirm(event: { detail: unknown }) { this.triggerEvent('fieldconfirm', event.detail); },
    fieldBlur(event: { detail: unknown }) { this.triggerEvent('fieldblur', event.detail); },
    dateChange(event: { currentTarget?: { dataset?: { key?: string } }; detail?: { value?: string } }) {
      const key = event.currentTarget?.dataset?.key;
      if (key && !this.properties.disabled) this.triggerEvent('fieldchange', { key, value: event.detail?.value || '' });
    },
    fieldChange(event: { detail: unknown }) { this.triggerEvent('fieldchange', event.detail); },
    entityOpen(event: { detail: unknown }) { this.triggerEvent('entityopen', event.detail); },
  },
});
