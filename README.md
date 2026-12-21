# 榫序小程序 · Sunxu WX

面向原生微信小程序的 Sunxu 组件库。初版从通用 `mes-wx` 迁入原有组件并提供 Schema 组合能力，保留现有组件名、属性和事件。通用控件组合微信原生能力和 TDesign 小程序版 `1.16.0`。

## 安装与注册

从组件库的 `v0.1.14` 标签执行 `npm pack` 生成安装包，在小程序工程的 npm 安装目录执行安装命令。

```sh
npm install --save-exact /path/to/sunxu-wx-0.1.14.tgz
```

在微信开发者工具中执行「工具 → 构建 npm」。在页面或组件的 JSON 中加入组件注册。

```json
{
  "usingComponents": {
    "mes-tabs": "sunxu-wx/components/common/mes-tabs/index"
  }
}
```

```xml
<mes-tabs items="{{tabs}}" active-key="{{activeKey}}" bind:change="onTabChange" />
```

`tabs` 接收 `{ key, label }[]`，`activeKey` 由宿主控制，`change` 事件的 `detail.key` 是选中的键。默认使用标签样式。需要等宽下划线切换时传入 `variant="line"`，加载期间可传入 `disabled`。单项也可通过 `disabled` 禁用。见[组件目录](docs/component-catalog.md)。

在宿主的 `app.wxss` 中导入主题，即可加载组件尺寸、字体变量、TDesign 主题别名和 Ionicons 字体。

```css
@import "./miniprogram_npm/sunxu-wx/theme.wxss";
```

此路径假设 `app.wxss` 和 `miniprogram_npm` 同级。组件保留 `--mes-*` CSS 变量，可由宿主统一覆盖。自定义上传构建需要复制包的 `miniprogram_dist/`，解析 `usingComponents` 中的包名，并带上相应 TDesign 依赖。

列表筛选、排序和表单可使用 [Schema 组件规范](docs/ui-schema.md)。

## 宿主能力

搜索、Tab、列表卡片等组件可直接注册。项目相关能力由宿主传入。

| 能力 | 宿主接入 | 涉及组件 |
| --- | --- | --- |
| 权限展示 | `hasPermission(code)` 返回当前权限结果。`getGrantedPermissions()` 可额外提供原始授权，用于区分操作方案隐藏和无权限 | `app-permission-guard`、`mes-fab`、`mes-section-header` |
| 状态文本 | `formatStatusLabel(label)` 可返回项目自己的状态文案，缺省使用传入的 `label` | `mes-badge` 及其适配组件 |
| 条码生成 | `generateBarcode(text, type)` 返回 PNG 的 base64 或 PNG data URL | `app-barcode-view` |
| 客服二维码 | 通过原有 `value` 属性传入二维码内容 | `app-support-wechat-qr` |

在小程序初始化、相关组件挂载前配置需要的适配器。

```ts
import { configureSunxuWx } from 'sunxu-wx';

configureSunxuWx({
  hasPermission: (code) => access.can(code),
  getGrantedPermissions: () => access.grantedCodes(),
  formatStatusLabel: (label) => statusLabels[label] ?? label,
  generateBarcode: async (text, type) => (await barcodeApi.generate(text, type)).base64,
});
```

示例中的 `access`、`statusLabels` 和 `barcodeApi` 由宿主提供。每次配置替换所有适配器。缺少权限适配器时，要求权限的内容或操作会隐藏。缺少条码适配器时，条码组件显示生成失败。后端负责授权，宿主负责账号、路由和业务请求。

## 开发

```sh
npm ci
npm run typecheck
npm run build
npm pack --dry-run
```

npm 包包含 `miniprogram_dist/` 原生运行产物、类型声明和组件目录。Ionicons 的许可随字体保存在 `miniprogram_dist/assets/brand/IONICONS-LICENSE.txt`。迁移基线和兼容性记录见 [迁移记录](docs/migration.md)。
