import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';

const root = new URL('../miniprogram/components/common/mes-tabs/', import.meta.url);
const read = (name) => readFileSync(new URL(name, root), 'utf8');
const code = ts.transpileModule(read('index.ts'), {
  compilerOptions: { target: ts.ScriptTarget.ES2020 },
}).outputText;
let definition;
vm.runInNewContext(code, { Component: (value) => { definition = value; } });
assert.equal(definition.properties.variant.value, 'tag');
const events = [];
const context = {
  properties: { disabled: false, items: [{ key: 'day' }, { key: 'week', disabled: true }] },
  triggerEvent: (name, detail) => events.push([name, detail.key]),
};
definition.methods.onSelect.call(context, { detail: { value: 'day' } });
definition.methods.onSelect.call(context, { detail: { value: 'week' } });
context.properties.disabled = true;
definition.methods.onSelect.call(context, { detail: { value: 'day' } });
assert.deepEqual(events, [['change', 'day']]);
assert.match(read('index.wxml'), /theme="{{variant === 'line' \? 'line' : 'tag'}}"/);
assert.match(read('index.wxml'), /disabled="{{disabled \|\| item.disabled}}"/);
assert.match(read('index.wxss'), /\.mes-tabs__scroll--line\s*\{/);
console.log('PASS mes-tabs variants and disabled states');
