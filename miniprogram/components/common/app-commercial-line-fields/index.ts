import { commercialFieldsView, type CommercialField } from '../CommercialFields';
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
      this.setData(commercialFieldsView(fields));
    },
    fieldChange(event: { detail: unknown }) {
      if (!this.properties.disabled) this.triggerEvent('change', event.detail);
    },
    entityOpen(event: { detail: unknown }) {
      if (!this.properties.disabled) this.triggerEvent('entityopen', event.detail);
    },
  },
});
