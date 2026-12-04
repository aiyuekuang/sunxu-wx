export interface TabItem<T extends string = string> {
  key: T;
  label: string;
  count?: number;
}
