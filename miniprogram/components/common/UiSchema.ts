import type { FilterOption } from './FilterBar';

export type SchemaValue = string | number | boolean | null;
export type SchemaValues = Record<string, SchemaValue | undefined>;
export type SortDirection = 'ASC' | 'DESC';
export interface SchemaSortValue { orderBy: string; orderDir: SortDirection }
export interface SchemaSortOption {
  key: string;
  label: string;
  defaultDir: SortDirection;
  directions: SortDirection[];
}
export interface FieldRendererProps {
  material: Record<string, never>;
  warehouse: Record<string, never>;
  productionBom: Record<string, never>;
  existingBatch: {
    ownerType?: string; ownerRefId?: string; materialId?: string; warehouseId?: string;
    mode?: string; sourceDocType?: string; customerId?: string; disabledReason?: string;
  };
}
export type FieldRendererKey = keyof FieldRendererProps;
export const fieldRendererKeys = {
  material: true, warehouse: true, productionBom: true, existingBatch: true,
} as const satisfies Record<FieldRendererKey, true>;
function isFieldRendererKey(key: string): boolean {
  return Object.prototype.hasOwnProperty.call(fieldRendererKeys, key);
}
export type ComponentSchemaField = {
  [K in FieldRendererKey]: { type: 'component'; rendererKey: K; props?: FieldRendererProps[K] }
}[FieldRendererKey];

export interface FieldBase {
  key: string;
  label: string;
  required?: boolean;
  disabled?: boolean;
  placeholder?: string;
  hint?: string;
}
export type SchemaField = FieldBase & (
  | { type: 'text'; confirmType?: 'done' | 'next' | 'go' | 'search' | 'send'; cursorSpacing?: number }
  | { type: 'password'; confirmType?: 'done' | 'next' | 'go' | 'search' | 'send'; cursorSpacing?: number }
  | { type: 'number' | 'date' | 'boolean' | 'entity' }
  | { type: 'option'; options: FilterOption[] }
  | { type: 'date_range'; startKey: string; endKey: string }
  | ComponentSchemaField
);
export type SchemaFilter =
  | (FieldBase & { type: 'option'; placement: 'tab' | 'quick' | 'advanced'; options: FilterOption[] })
  | (Exclude<SchemaField, { type: 'password' }> & { placement: 'advanced' });
export interface ListToolbarSchema {
  search?: { placeholder?: string; label?: string };
  filters?: SchemaFilter[];
  sort?: SchemaSortOption[];
}
export interface SchemaFormSection { key: string; title?: string; fields: SchemaField[] }
export interface FormSchema { sections: SchemaFormSection[] }

export interface SchemaFieldView {
  key: string;
  field: SchemaField;
  value: SchemaValue | undefined;
  displayLabel: string;
  error: string;
}
export function fieldView(field: SchemaField, values: SchemaValues, labels: Record<string, string>, errors: Record<string, string>): SchemaFieldView {
  const value = values[field.key];
  return {
    key: field.key, field, value,
    displayLabel: labels[field.key] || (field.type === 'option' ? field.options.find(option => option.value === value)?.label || '' : ''),
    error: errors[field.key] || '',
  };
}
/** Check schema structure before integrating a page. Business validation belongs to the host. */
export function validateListToolbarSchema(schema: ListToolbarSchema): string[] {
  const errors: string[] = [];
  const keys = new Set<string>();
  const addKey = (key: string) => {
    if (!key || keys.has(key)) errors.push('筛选键为空或重复：' + key);
    keys.add(key);
  };
  let tabs = 0;
  for (const filter of schema.filters || []) {
    addKey(filter.key);
    if (filter.placement === 'tab') tabs++;
    const filterKey = filter.key;
    if (filter.placement !== 'advanced' && filter.type !== 'option') errors.push('快捷筛选必须使用选项：' + filterKey);
    if (filter.type === 'component' && !isFieldRendererKey(filter.rendererKey)) {
      errors.push('未知字段组件：' + filter.key);
    }
    if (filter.type === 'option') {
      const values = new Set<string>();
      for (const option of filter.options) {
        if (values.has(option.value)) errors.push('选项值重复：' + filter.key + '/' + option.value);
        values.add(option.value);
      }
    }
    if (filter.type === 'date_range') {
      addKey(filter.startKey);
      addKey(filter.endKey);
    }
  }
  if (tabs > 1) errors.push('列表只能配置一组状态标签');
  const sortKeys = new Set<string>();
  for (const sort of schema.sort || []) {
    if (!sort.key || sortKeys.has(sort.key)) errors.push('排序键为空或重复：' + sort.key);
    sortKeys.add(sort.key);
    if (!sort.directions.length || !sort.directions.includes(sort.defaultDir) ||
        sort.directions.some(dir => dir !== 'ASC' && dir !== 'DESC') ||
        new Set(sort.directions).size !== sort.directions.length) errors.push('排序方向无效：' + sort.key);
  }
  return errors;
}
export function validateFormSchema(schema: FormSchema): string[] {
  const errors: string[] = [];
  const sections = new Set<string>();
  const fields = new Set<string>();
  for (const section of schema.sections) {
    if (!section.key || sections.has(section.key)) errors.push('表单分组键为空或重复：' + section.key);
    sections.add(section.key);
    for (const field of section.fields) {
      for (const key of field.type === 'date_range' ? [field.key, field.startKey, field.endKey] : [field.key]) {
        if (!key || fields.has(key)) errors.push('表单字段键为空或重复：' + key);
        fields.add(key);
      }
      if (field.type === 'component' && !isFieldRendererKey(field.rendererKey)) {
        errors.push('未知字段组件：' + field.key);
      }
      if (field.type === 'option' && new Set(field.options.map(option => option.value)).size !== field.options.length) {
        errors.push('选项值重复：' + field.key);
      }
    }
  }
  return errors;
}
