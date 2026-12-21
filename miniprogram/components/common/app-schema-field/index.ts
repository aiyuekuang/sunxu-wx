import type { SchemaField, SchemaValue } from '../UiSchema';

Component({
  properties: {
    field: { type: Object, value: {} },
    value: { type: null, value: null },
    displayLabel: { type: String, value: '' },
    error: { type: String, value: '' },
    disabled: { type: Boolean, value: false },
    focused: { type: Boolean, value: false },
    presentation: { type: String, value: 'form' },
  },
  data: {
    options: [] as Array<{ label: string; value: string }>,
    optionIndex: 0,
    textValue: '',
    selectedLabel: '',
  },
  observers: {
    'field,value,displayLabel'() { this.refresh(); },
  },
  lifetimes: { attached() { this.refresh(); } },
  methods: {
    refresh() {
      const field = this.properties.field as SchemaField;
      const value = this.properties.value as SchemaValue;
      const options = field.type === 'option'
        ? [{ label: field.placeholder || '请选择', value: '' }, ...field.options]
        : [];
      const optionIndex = Math.max(0, options.findIndex(option => option.value === value));
      const textValue = value === null || value === undefined ? '' : String(value);
      const selectedLabel = String(this.properties.displayLabel || options[optionIndex]?.label || '');
      const patch: Record<string, unknown> = {};
      if (JSON.stringify(options) !== JSON.stringify(this.data.options)) patch.options = options;
      if (optionIndex !== this.data.optionIndex) patch.optionIndex = optionIndex;
      if (textValue !== this.data.textValue) patch.textValue = textValue;
      if (selectedLabel !== this.data.selectedLabel) patch.selectedLabel = selectedLabel;
      if (Object.keys(patch).length) this.setData(patch);
    },
    emitValue(value: SchemaValue) {
      const field = this.properties.field as SchemaField;
      if (!this.properties.disabled && !field.disabled) this.triggerEvent('change', { key: field.key, value });
    },
    onFocus() { this.triggerEvent('focus', { key: (this.properties.field as SchemaField).key }); },
    onConfirm() { this.triggerEvent('confirm', { key: (this.properties.field as SchemaField).key }); },
    onBlur() { this.triggerEvent('blur', { key: (this.properties.field as SchemaField).key }); },
    onInput(event: { detail?: { value?: string } }) {
      this.emitValue(String(event.detail?.value ?? ''));
    },
    onOption(event: { detail?: { value?: number | string } }) {
      const option = this.data.options[Number(event.detail?.value)];
      if (option) this.emitValue(option.value);
    },
    onChip(event: { detail?: { value?: string } }) {
      const value = String(event.detail?.value ?? '');
      this.emitValue(this.properties.value === value ? '' : value);
    },
    onBoolean(event: { detail?: { value?: boolean } }) {
      this.emitValue(Boolean(event.detail?.value));
    },
    onDate(event: { detail?: { value?: string } }) {
      this.emitValue(String(event.detail?.value || ''));
    },
    openEntity() {
      const field = this.properties.field as SchemaField;
      if (!this.properties.disabled && !field.disabled) this.triggerEvent('entityopen', { key: field.key });
    },
    openComponent() {
      const field = this.properties.field as SchemaField;
      if (field.type === 'component' && !this.properties.disabled && !field.disabled) {
        this.triggerEvent('entityopen', { key: field.key, rendererKey: field.rendererKey, props: field.props || {} });
      }
    },
    clearEntity() { this.emitValue(''); },
  },
});
