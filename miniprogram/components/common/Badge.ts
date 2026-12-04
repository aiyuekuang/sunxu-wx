export type StatusConfig<T extends string = string> = Record<
  T,
  { label: string; color: string; bg?: string }
>;
