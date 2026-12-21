import type { SchemaField, SchemaValue, SchemaValues } from './UiSchema';

/** Existing text rows remain valid. Typed fields can use the full form schema contract. */
export type CommercialField = (SchemaField | { key: string; label: string; type?: undefined; placeholder?: string; disabled?: boolean })
  & {
    value?: SchemaValue; displayLabel?: string; error?: string;
    startValue?: string; endValue?: string; startError?: string; endError?: string;
  };

export function commercialFieldsView(fields: CommercialField[]) {
  const values: SchemaValues = {};
  const labels: Record<string, string> = {};
  const errors: Record<string, string> = {};
  const schemaFields = fields.map(field => {
    const { value, displayLabel, error, startValue, endValue, startError, endError, ...definition } = field;
    values[field.key] = value;
    if (displayLabel) labels[field.key] = displayLabel;
    if (error) errors[field.key] = error;
    if (definition.type === 'date_range') {
      values[definition.startKey] = startValue;
      values[definition.endKey] = endValue;
      if (startError) errors[definition.startKey] = startError;
      if (endError) errors[definition.endKey] = endError;
    }
    return { ...definition, type: definition.type || 'text' } as SchemaField;
  });
  return { sections: [{ key: 'commercial', fields: schemaFields }], values, labels, errors };
}
