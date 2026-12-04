export interface MetricItem {
  label: string;
  value: string | number;
  tone?: "normal" | "success" | "warning" | "danger";
  hint?: string;
}

Component({
  properties: {
    items: { type: Array, value: [] },
    columns: { type: Number, value: 3 },
  },
});
