import { bindBusinessField, type FormSchema, type SchemaField, type ListCardSchema, type DocumentAction } from '../miniprogram';

const fields: SchemaField[] = [
  bindBusinessField('material', { key: 'materialId' }),
  bindBusinessField('existingBatch', { key: 'batchId', props: { warehouseId: 'W1' } }),
  { key: 'batch', label: '批次', type: 'component', rendererKey: 'existingBatch', props: { materialId: 'M1' } },
];
const form: FormSchema = { sections: [{ key: 'base', fields }] };
const card: ListCardSchema = { idKey: 'id', titleKey: 'number' };
const deleteAction: DocumentAction = { key: 'delete', label: '删除', tone: 'danger' };
const material = bindBusinessField('material', { key: 'materialId' });
const materialRenderer: 'material' = material.rendererKey;
// @ts-expect-error Material has no batch context.
bindBusinessField('material', { key: 'material', props: { warehouseId: 'W1' } });
// @ts-expect-error Unknown renderer key.
bindBusinessField('missing', { key: 'x' });
// @ts-expect-error Props must match the renderer.
const invalid: SchemaField = { key: 'x', label: '物料', type: 'component', rendererKey: 'material', props: { warehouseId: 'W1' } };
void [form, card, deleteAction, invalid, materialRenderer];
