export type BadgeTone = 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'muted';
export interface DocumentAction {
  key: string;
  label: string;
  primary?: boolean;
  tone?: 'danger';
  disabled?: boolean;
}
export interface ListCardRow {
  key: string;
  label: string;
  /** Optional display labels indexed by the serialized value. */
  labels?: Record<string, string>;
}
export interface ListCardSchema {
  idKey: string;
  titleKey: string;
  descriptionKey?: string;
  metaKey?: string;
  status?: { key: string; options: Record<string, { label: string; tone: BadgeTone }> };
  rows?: ListCardRow[];
}
export type ListCardRecord = Record<string, string | number | boolean | null | undefined>;
export function listCardView(schema: ListCardSchema, record: ListCardRecord) {
  const text = (key?: string): string => key ? String(record[key] ?? '') : '';
  const statusValue = schema.status ? text(schema.status.key) : '';
  const status = schema.status && Object.prototype.hasOwnProperty.call(schema.status.options, statusValue)
    ? schema.status.options[statusValue] : undefined;
  return {
    id: text(schema.idKey), title: text(schema.titleKey), description: text(schema.descriptionKey),
    meta: text(schema.metaKey), statusLabel: status?.label || statusValue, statusTone: status?.tone || 'default',
    rows: (schema.rows || []).map(row => {
      const value = text(row.key);
      return {
        key: row.key, label: row.label,
        value: row.labels && Object.prototype.hasOwnProperty.call(row.labels, value) ? row.labels[value] : value,
      };
    }).filter(row => row.value !== ''),
  };
}
