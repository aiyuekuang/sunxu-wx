import type { CommercialField } from '../CommercialFields';
import type { SchemaField, SchemaValues } from '../UiSchema';

Component({
  properties: {
    fields: { type: Array, value: [] }, disabled: { type: Boolean, value: false },
  },
  data: {
    sections: [] as Array<{ key: string; fields: SchemaField[] }>,
    values: {} as SchemaValues, labels: {} as Record<string, string>, errors: {} as Record<string, string>,
  },
  observers: { fields() { this.refresh(); } },
  lifetimes: { attached() { this.refresh(); } },
  methods: {
    refresh() {
      const fields = this.properties.fields as CommercialField[];
      const values: SchemaValues = {};
      const labels: Record<string, string> = {};
      const errors: Record<string, string> = {};
      const schemaFields = fields.map(field => {
        const { value, displayLabel, error, ...definition } = field;
        values[field.key] = value;
        if (displayLabel) labels[field.key] = displayLabel;
        if (error) errors[field.key] = error;
        return { ...definition, type: definition.type || 'text' } as SchemaField;
      });
      this.setData({ sections: [{ key: 'commercial', fields: schemaFields }], values, labels, errors });
    },
    fieldChange(event: { detail: unknown }) {
      if (!this.properties.disabled) this.triggerEvent('change', event.detail);
    },
    entityOpen(event: { detail: unknown }) {
      if (!this.properties.disabled) this.triggerEvent('entityopen', event.detail);
    },
  },
});
