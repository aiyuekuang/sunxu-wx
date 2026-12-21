import type { ComponentSchemaField, FieldRendererKey, FieldRendererProps, SchemaField } from './UiSchema';

type BusinessFieldDefinitions = {
  [K in FieldRendererKey]: Omit<Extract<ComponentSchemaField, { rendererKey: K }>, 'key'> & {
    label: string; placeholder?: string; required?: boolean; disabled?: boolean; hint?: string;
  };
};

/** Shared presentation defaults. Candidate scope and business rules belong to the host. */
export const businessFieldDefinitions = {
  material: { type: 'component', rendererKey: 'material', label: '物料', placeholder: '请选择物料' },
  warehouse: { type: 'component', rendererKey: 'warehouse', label: '仓库', placeholder: '请选择仓库' },
  productionBom: { type: 'component', rendererKey: 'productionBom', label: '生产BOM', placeholder: '请选择生产BOM' },
  existingBatch: { type: 'component', rendererKey: 'existingBatch', label: '批次', placeholder: '选择已有批次' },
} as const satisfies BusinessFieldDefinitions;

export interface BusinessFieldBinding<K extends FieldRendererKey> {
  key: string;
  label?: string;
  required?: boolean;
  disabled?: boolean;
  placeholder?: string;
  hint?: string;
  props?: FieldRendererProps[K];
}

/** Bind a shared field to a host value key and the current scene's candidate context. */
export function bindBusinessField<K extends FieldRendererKey>(
  rendererKey: K, binding: BusinessFieldBinding<NoInfer<K>>,
): Extract<SchemaField, { type: 'component' }> {
  return { ...businessFieldDefinitions[rendererKey], ...binding } as ComponentSchemaField & Pick<SchemaField, 'key' | 'label'>;
}
