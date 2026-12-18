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

## 表单

`FormSchema` 包含 sections，每组包含 fields。支持 text、password、number、date、boolean、option、entity、date_range。password 使用 mes-input 的 secureToggle，默认隐藏并提供显隐图标，不负责保存密码。text 和 password 可配置 confirmType、cursorSpacing。字段可配置 required、disabled、placeholder 和 hint。数字输入可能暂时返回字符串，宿主负责最终转换与校验。日期使用本地日期字符串。日期范围展开为起止键。

```xml
<app-schema-form sections="{{formSchema.sections}}" values="{{values}}" labels="{{entityLabels}}"
  errors="{{fieldErrors}}" disabled="{{busy}}" bind:fieldchange="onField" bind:entityopen="onEntity" />
```

字段变化和实体选择事件与高级筛选一致。输入字段可通过 focusedKey 控制焦点，fieldfocus、fieldconfirm 和 fieldblur 返回 { key }。宿主可用 fieldfocus 和 fieldblur 同步 focusedKey。errors 按字段键提供错误文案。组件不自动执行必填校验或发起网络请求。复杂业务字段可继续使用现有控件并由页面组合。

## 检查

使用 TypeScript 的 `satisfies ListToolbarSchema` 或 `satisfies FormSchema` 检查配置。可调用 `validateListToolbarSchema` 和 `validateFormSchema` 获取结构错误列表。组件库执行 `npm run check:schema` 同时构建并检查示例配置。
