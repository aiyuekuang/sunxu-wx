export const listSchema = {
  search: { placeholder: '搜索工单号', label: '搜索工单号' },
  filters: [
    { key: 'status', label: '状态', type: 'option', placement: 'tab', options: [
      { value: 'all', label: '全部' }, { value: 'active', label: '进行中' },
    ] },
    { key: 'priority', label: '优先级', type: 'option', placement: 'quick', options: [
      { value: 'high', label: '高' }, { value: 'low', label: '低' },
    ] },
    { key: 'owner', label: '负责人', type: 'entity', placement: 'advanced' },
    { key: 'planned', label: '计划日期', type: 'date_range', placement: 'advanced', startKey: 'from', endKey: 'to' },
    { key: 'overdue', label: '仅逾期', type: 'boolean', placement: 'advanced' },
  ],
  sort: [{ key: 'createdAt', label: '创建时间', defaultDir: 'DESC', directions: ['DESC', 'ASC'] }],
};

export const formSchema = {
  sections: [{ key: 'base', title: '基本信息', fields: [
    { key: 'name', label: '名称', type: 'text', required: true },
    { key: 'quantity', label: '数量', type: 'number' },
    { key: 'owner', label: '负责人', type: 'entity' },
    { key: 'enabled', label: '启用', type: 'boolean' },
  ] }],
};

export const cardSchema = {
  idKey: 'id', titleKey: 'number', descriptionKey: 'customer',
  status: { key: 'status', options: { active: { label: '进行中', tone: 'primary' } } },
  rows: [{ key: 'quantity', label: '数量' }],
};
