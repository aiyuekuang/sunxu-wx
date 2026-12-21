import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { listSchema, formSchema, cardSchema } from '../examples/ui-schema.mjs';

const require = createRequire(import.meta.url);
const api = require('../miniprogram_dist/index.js');
assert.deepEqual(api.validateListToolbarSchema(listSchema), []);
assert.deepEqual(api.validateFormSchema(formSchema), []);
const material = api.bindBusinessField('material', { key: 'materialId', required: true });
const batch = api.bindBusinessField('existingBatch', { key: 'batchId', props: { warehouseId: 'W1' } });
assert.equal(material.rendererKey, 'material');
assert.equal(batch.props.warehouseId, 'W1');
assert.deepEqual(api.validateFormSchema({ sections: [{ key: 'base', fields: [material, batch] }] }), []);
assert.equal(api.validateFormSchema({ sections: [{ key: 'base', fields: [
  { key: 'x', label: 'X', type: 'component', rendererKey: 'missing' },
] }] }).length, 1);
const { listCardView } = require('../miniprogram_dist/components/common/ListCardSchema.js');
const view = listCardView(cardSchema, { id: 1, number: 'N1', status: 'active', quantity: 0 });
assert.equal(view.id, '1');
assert.equal(view.statusLabel, '进行中');
assert.equal(view.rows[0].value, '0');

let definition;
globalThis.Component = value => { definition = value; };
function loadComponent(name) {
  definition = undefined;
  require('../miniprogram_dist/components/common/' + name + '/index.js');
  assert.ok(definition, name);
  return definition;
}
function context(properties) {
  const events = [];
  return { properties, events, triggerEvent: (...args) => events.push(args), setData() {} };
}
const toolbar = loadComponent('app-list-toolbar');
const disabled = context({ disabled: true, schema: listSchema });
toolbar.methods.tabChange.call(disabled, { detail: { value: 'active' } });
toolbar.methods.quickChange.call(disabled, { detail: { key: 'priority', value: 'high' } });
toolbar.methods.quickReset.call(disabled);
assert.deepEqual(disabled.events, []);
const filter = loadComponent('mes-filter-bar');
const lockedFilter = context({ disabled: true });
filter.methods.openQuickFilter.call(lockedFilter, { currentTarget: { dataset: { key: 'priority' } } });
filter.methods.resetFilters.call(lockedFilter);
assert.deepEqual(lockedFilter.events, []);
const card = loadComponent('app-list-card');
const passive = context({ pressable: false, disabled: false });
card.methods.onPress.call(passive);
card.methods.onLongPress.call(passive);
assert.deepEqual(passive.events, []);
const form = loadComponent('app-schema-form');
const dateContext = context({ disabled: false });
form.methods.dateChange.call(dateContext, { currentTarget: { dataset: { key: 'from' } }, detail: { value: '2026-12-01' } });
assert.deepEqual(dateContext.events[0], ['fieldchange', { key: 'from', value: '2026-12-01' }]);
const field = loadComponent('app-schema-field');
const selected = context({ field: batch, disabled: false });
field.methods.openComponent.call(selected);
assert.deepEqual(selected.events[0], ['entityopen', { key: 'batchId', rendererKey: 'existingBatch', props: { warehouseId: 'W1' } }]);
delete globalThis.Component;
console.log('Component contracts valid');
