function formatLocalDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatLocalTime(date: Date): string {
  const hour = String(date.getHours()).padStart(2, '0');
  const minute = String(date.getMinutes()).padStart(2, '0');
  return `${hour}:${minute}`;
}

Component({
  properties: {
    label: { type: String, value: '日期' },
    value: { type: String, value: '' },
    displayValue: { type: String, value: '' },
    mode: { type: String, value: 'date' },
    start: { type: String, value: '' },
    end: { type: String, value: '' },
    minimumDate: { type: String, value: '' },
    maximumDate: { type: String, value: '' },
    required: { type: Boolean, value: false },
    disabled: { type: Boolean, value: false },
    disabledReason: { type: String, value: '' },
    compact: { type: Boolean, value: false },
    clearable: { type: Boolean, value: true },
    accessibilityLabel: { type: String, value: '' },
    help: { type: String, value: '' },
    placeholder: { type: String, value: '请选择' },
    error: { type: String, value: '' },
  },
  data: { dateValue: '', timeValue: '' },
  observers: {
    'value,displayValue,minimumDate,maximumDate,mode'() {
      this.refresh();
    },
  },
  lifetimes: { attached() { this.refresh(); } },
  methods: {
    refresh() {
      const value = String(this.properties.value || '');
      const dateValue = value.slice(0, 10);
      const timeValue = value.includes('T')
        ? value.slice(11, 16)
        : value.length >= 16 ? value.slice(11, 16) : '';
      this.setData({
        dateValue,
        timeValue: timeValue || (this.properties.mode === 'datetime' ? formatLocalTime(new Date()) : ''),
      });
    },
    onChange(event: { detail?: { value?: string } }) {
      this.triggerEvent('change', { value: event.detail?.value || '' });
    },
    onDateChange(event: { detail?: { value?: string } }) {
      const date = String(event.detail?.value || '');
      const time = this.data.timeValue || formatLocalTime(new Date());
      this.setData({ dateValue: date, timeValue: time });
      this.triggerEvent('change', { value: `${date}T${time}:00` });
    },
    onTimeChange(event: { detail?: { value?: string } }) {
      const time = String(event.detail?.value || '00:00');
      const date = this.data.dateValue || formatLocalDate(new Date());
      this.setData({ dateValue: date, timeValue: time });
      this.triggerEvent('change', { value: `${date}T${time}:00` });
    },
    clear() {
      if (this.properties.disabled || !this.properties.clearable) return;
      this.triggerEvent('change', { value: '' });
    },
    forwardHelp(event: unknown) {
      this.triggerEvent('help', (event as { detail?: unknown })?.detail);
    },
  },
});
