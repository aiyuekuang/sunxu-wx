import type { SchemaField, SchemaValue } from './UiSchema';

/** Existing text rows remain valid. Typed fields can use the full form schema contract. */
export type CommercialField = (SchemaField | { key: string; label: string; type?: undefined; placeholder?: string; disabled?: boolean })
  & { value?: SchemaValue; displayLabel?: string; error?: string };
