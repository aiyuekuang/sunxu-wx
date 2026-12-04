type RuntimeWindowInfo = { statusBarHeight?: number };
type RuntimeWx = typeof wx & {
  getWindowInfo?: () => RuntimeWindowInfo;
  getSystemInfoSync?: () => RuntimeWindowInfo;
};

export function getStatusBarHeight(): number {
  const runtimeWx = wx as RuntimeWx;
  const windowInfo = runtimeWx.getWindowInfo?.();
  if (typeof windowInfo?.statusBarHeight === "number") {
    return windowInfo.statusBarHeight;
  }

  return runtimeWx.getSystemInfoSync?.().statusBarHeight || 0;
}
