import type { ComponentSchemaField, FieldBase, FieldRendererKey, FieldRendererProps } from './UiSchema';

interface BusinessFieldContract {
  valueType: 'string';
  changeEvent: 'change';
  openEvent: 'entityopen';
  candidateSource: 'host';
}

type BusinessFieldDefinitions = {
  [K in FieldRendererKey]: Omit<Extract<ComponentSchemaField, { rendererKey: K }>, 'key'> & BusinessFieldContract & {
    label: string; placeholder?: string; required?: boolean; disabled?: boolean; hint?: string;
  };
};

const entityContract = {
  valueType: 'string', changeEvent: 'change', openEvent: 'entityopen', candidateSource: 'host',
} as const satisfies BusinessFieldContract;

/** Shared field presentation contracts. Candidate scope and business rules belong to the host. */
export const businessFieldDefinitions = {
  material: { ...entityContract, type: 'component', rendererKey: 'material', label: '物料', placeholder: '请选择物料' },
  warehouse: { ...entityContract, type: 'component', rendererKey: 'warehouse', label: '仓库', placeholder: '请选择仓库' },
  productionBom: { ...entityContract, type: 'component', rendererKey: 'productionBom', label: '生产BOM', placeholder: '请选择生产BOM' },
  existingBatch: { ...entityContract, type: 'component', rendererKey: 'existingBatch', label: '批次', placeholder: '选择已有批次' },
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
): FieldBase & Extract<ComponentSchemaField, { rendererKey: K }> {
  const definition = businessFieldDefinitions[rendererKey];
  // The renderer and its props share the same generic key.
  return {
    type: 'component', rendererKey, key: binding.key,
    label: binding.label ?? definition.label,
    placeholder: binding.placeholder ?? definition.placeholder,
    ...(binding.required === undefined ? {} : { required: binding.required }),
    ...(binding.disabled === undefined ? {} : { disabled: binding.disabled }),
    ...(binding.hint === undefined ? {} : { hint: binding.hint }),
    ...(binding.props === undefined ? {} : { props: binding.props }),
  } as unknown as FieldBase & Extract<ComponentSchemaField, { rendererKey: K }>;
}
