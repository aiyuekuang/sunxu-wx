import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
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
const toolbarContext = context({ schema: listSchema, values: { status: 'active', priority: 'high' }, sortValue: null });
let toolbarPatch;
toolbarContext.setData = patch => { toolbarPatch = patch; };
toolbar.methods.refresh.call(toolbarContext);
assert.equal(toolbarPatch.hasQuickValues, true);
toolbarContext.properties.values = { status: 'active' };
toolbar.methods.refresh.call(toolbarContext);
assert.equal(toolbarPatch.hasQuickValues, false);
const toolbarMarkup = readFileSync(new URL('../miniprogram/components/common/app-list-toolbar/index.wxml', import.meta.url), 'utf8');
assert.match(toolbarMarkup, /showReset="{{hasQuickValues}}"/);
const search = loadComponent('mes-search-bar');
const clearedSearch = context({ disabled: false, loading: false });
clearedSearch.data = { currentValue: 'WO123' };
clearedSearch.setData = patch => Object.assign(clearedSearch.data, patch);
search.methods.onClear.call(clearedSearch);
search.methods.onInput.call(clearedSearch, { detail: { value: '', trigger: 'clear' } });
assert.deepEqual(clearedSearch.events, [['input', { value: '' }], ['clear', { value: '' }]]);
assert.equal(clearedSearch.data.currentValue, '');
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
const commercial = require('../miniprogram_dist/components/common/CommercialFields.js');
const range = commercial.commercialFieldsView([{ key: 'period', label: '期间', type: 'date_range',
  startKey: 'from', endKey: 'to', startValue: '2026-12-01', endValue: '2026-12-31', endError: '日期无效' }]);
assert.equal(range.values.from, '2026-12-01');
assert.equal(range.values.to, '2026-12-31');
assert.equal(range.errors.to, '日期无效');

const unlocked = context({ disabled: false, filterExpanded: false });
unlocked.data = { sortVisible: false };
const updates = [];
unlocked.setData = patch => updates.push(patch);
toolbar.methods.sortOpen.call(unlocked, { detail: { key: 'filter' } });
assert.equal(updates.length, 0);
toolbar.methods.sortOpen.call(unlocked, { detail: { key: 'sort' } });
toolbar.methods.filterOpen.call(unlocked, { detail: { key: 'filter' } });
assert.deepEqual(updates, [{ sortVisible: true }, { sortVisible: false }]);
assert.deepEqual(unlocked.events, [['filteropen']]);
toolbar.methods.entityAction.call(unlocked, { detail: { key: 'material' } });
assert.deepEqual(unlocked.events[1], ['entityaction', { key: 'material' }]);

const password = context({ field: { key: 'password', type: 'password' } });
field.methods.onFocus.call(password);
field.methods.onConfirm.call(password);
field.methods.onBlur.call(password);
assert.deepEqual(password.events, [['focus', { key: 'password' }], ['confirm', { key: 'password' }], ['blur', { key: 'password' }]]);

const schemaCard = loadComponent('app-schema-list-card');
assert.ok(schemaCard.properties.accessibilityLabel);
assert.ok(schemaCard.properties.accessibilityHint);
const cardMarkup = readFileSync(new URL('../miniprogram/components/common/app-schema-list-card/index.wxml', import.meta.url), 'utf8');
assert.match(cardMarkup, /item\.tone === 'danger'/);
const cardContext = context({ disabled: false, actions: [{ key: 'edit' }, { key: 'delete', disabled: true }] });
cardContext.data = { view: { id: '1' } };
schemaCard.methods.action.call(cardContext, { currentTarget: { dataset: { key: 'delete' } } });
schemaCard.methods.action.call(cardContext, { currentTarget: { dataset: { key: 'edit' } } });
assert.deepEqual(cardContext.events, [['action', { id: '1', key: 'edit' }]]);
delete globalThis.Component;
console.log('Component contracts valid');
