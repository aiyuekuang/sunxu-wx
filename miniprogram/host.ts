export type SunxuWxBarcodeType = "code128" | "qrcode" | "ean13" | "datamatrix";

export interface SunxuWxOptions {
  hasPermission?: (code: string) => boolean;
  getGrantedPermissions?: () => readonly string[] | undefined;
  formatStatusLabel?: (label: string) => string;
  generateBarcode?: (text: string, type: SunxuWxBarcodeType) => Promise<string>;
}

let options: Readonly<SunxuWxOptions> = {};

export function configureSunxuWx(nextOptions: SunxuWxOptions): void {
  options = { ...nextOptions };
}

export function getSunxuWxOptions(): Readonly<SunxuWxOptions> {
  return options;
}

export function hasHostPermission(code: string): boolean {
  return options.hasPermission?.(code) === true;
}
