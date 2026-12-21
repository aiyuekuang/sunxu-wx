# 列表与表单 Schema

类型从 `sunxu-wx` 导入。可运行的配置示例见 [ui-schema.mjs](../examples/ui-schema.mjs)。组件使用受控数据，宿主负责请求、权限、业务校验、弹窗选择和提交。

## 列表

`ListToolbarSchema` 配置搜索、筛选和排序。每个筛选键唯一。状态标签最多一组，使用 `placement: 'tab'` 的选项字段，显式提供“全部”选项。常用选项使用 `quick`，其他字段使用 `advanced`。日期范围提供独立的 `startKey` 和 `endKey`。排序方向为 `ASC` 或 `DESC`，默认方向必须在允许方向中。

在页面 JSON 注册 `app-list-toolbar` 和 `app-filter-schema-sheet` 后使用。

```xml
<app-list-toolbar schema="{{schema}}" values="{{values}}" searchValue="{{keyword}}"
  sortValue="{{sort}}" advancedCount="{{advancedCount}}" filterExpanded="{{filterVisible}}"
  disabled="{{busy}}" bind:input="onInput" bind:search="onSearch" bind:clear="onClear"
  bind:tabchange="onTab" bind:change="onQuick" bind:reset="onQuickReset"
  bind:sortchange="onSort" bind:filteropen="onFilterOpen" />
<app-filter-schema-sheet visible="{{filterVisible}}" suspended="{{entityVisible}}"
  fields="{{advancedFields}}" values="{{draft}}" labels="{{entityLabels}}" errors="{{fieldErrors}}"
  bind:fieldchange="onField" bind:entityopen="onEntity" bind:reset="onReset"
  bind:apply="onApply" bind:close="onClose" />
```

搜索事件返回 `{ value }`，标签和快捷筛选返回 `{ key, value }`。清除快捷选项时 value 可能为 undefined。重置只涉及快捷筛选。排序返回 `{ orderBy, orderDir }`。高级面板传入 `SchemaField[]`，通常从 filters 中选取 advanced 项。字段变化返回 `{ key, value }`，实体选择返回 `{ key }`。宿主维护草稿，应用时校验并提交，关闭时丢弃草稿。外部实体选择期间使用 suspended 隐藏面板。labels 按字段键提供实体名称。

高级筛选的选项以可换行的胶囊展示，点击已选项清除该条件；布尔条件使用同一行的标签和开关，实体选择控件占满可用宽度。表单继续使用表单字段的默认呈现。`app-schema-field` 的 `presentation="filter"` 用于该筛选呈现。

## 表单

`FormSchema` 包含 sections，每组包含 fields。支持 text、password、number、date、boolean、option、entity、date_range 和已注册的领域组件。字段可配置 required、disabled、placeholder 和 hint。数字输入可能暂时返回字符串，宿主负责最终转换与校验。日期使用本地日期字符串。日期范围展开为起止键。

```xml
<app-schema-form sections="{{formSchema.sections}}" values="{{values}}" labels="{{entityLabels}}"
  errors="{{fieldErrors}}" disabled="{{busy}}" bind:fieldchange="onField" bind:entityopen="onEntity" />
```

表单支持 focusedKey 和 fieldfocus、fieldconfirm、fieldblur 事件。字段事件与高级筛选一致。errors 按字段键提供错误文案。组件不自动执行必填校验或发起网络请求。复杂业务字段可继续使用现有控件并由页面组合。

## 检查

使用 TypeScript 的 `satisfies ListToolbarSchema` 或 `satisfies FormSchema` 检查配置。可调用 `validateListToolbarSchema` 和 `validateFormSchema` 获取结构错误列表。组件库执行 `npm run check:schema` 同时构建并检查示例配置。

## 领域字段

`bindBusinessField` 从集中维护的字段定义生成场景字段。绑定 key 由宿主决定，候选范围和权限由宿主负责。当前注册 `material`、`warehouse`、`productionBom`、`existingBatch`。通过 `rendererKey` 与 props 的联合类型限制配置，原生组件在 `app-schema-field` 中显式注册。

字段定义同时公开值类型、变更与选择事件以及候选来源。业务项目维护场景字段标识、必填、依赖、权限和提交映射。绑定结果保留具体的 rendererKey 类型。

```ts
import { bindBusinessField, type FormSchema } from 'sunxu-wx';

const schema = {
  sections: [{
    key: 'base',
    fields: [
      bindBusinessField('material', { key: 'materialId', required: true }),
      bindBusinessField('existingBatch', {
        key: 'batchId',
        props: { materialId: 'M1', warehouseId: 'W1' },
      }),
    ],
  }],
} satisfies FormSchema;
```

领域字段与普通字段一样可用于高级筛选。选择时 `entityopen` 返回 `{ key, rendererKey, props }`，普通 entity 字段仍返回 `{ key }`。清空通过字段变更事件返回空字符串。宿主传入值及对应 labels，处理依赖清值、选择、回填和提交。新增领域组件需同时扩展类型、注册、原生渲染和测试。

## 列表卡片

`app-schema-list-card` 使用 `ListCardSchema` 描述标题、描述、状态、附加行和记录标识。传入 record 与按当前记录计算的 actions。支持 `press` 返回 `{ id }`，`action` 返回 `{ id, key }`。操作权限和业务决策由宿主计算。超过三项操作时，后续操作收进“更多”。

破坏性操作可设置 `tone: 'danger'`，宿主负责确认和执行。卡片支持 `accessibilityLabel` 和 `accessibilityHint`，未设置标签时使用标题。

需要进度等独立业务内容时，可使用 `details` 命名插槽。插槽位于通用信息行之后、操作区之前，业务内容由宿主维护。

```ts
import type { ListCardSchema, DocumentAction } from 'sunxu-wx';

const card = {
  idKey: 'id', titleKey: 'number', descriptionKey: 'customerName',
  status: { key: 'status', options: { active: { label: '进行中', tone: 'primary' } } },
  rows: [{ key: 'quantity', label: '数量' }],
} satisfies ListCardSchema;
const actions: DocumentAction[] = [{ key: 'open', label: '查看' }];
```

```xml
<app-schema-list-card schema="{{card}}" record="{{item}}" actions="{{item.actions}}"
  pressable bind:press="onRecord" bind:action="onAction">
  <view slot="details">{{item.progressText}}</view>
</app-schema-list-card>
```

## 商业字段与操作

`app-commercial-line-fields` 的旧文本字段配置继续可用。字段也可使用 `SchemaField`，附带 value、displayLabel 和 error。日期范围使用 startValue、endValue、startError 和 endError。事件为 `change` 与 `entityopen`。审批和单据操作栏共用 `DocumentAction` 契约，操作可配置 primary 和 disabled。通用显示默认值来自主题，业务状态和副作用由宿主管理。
