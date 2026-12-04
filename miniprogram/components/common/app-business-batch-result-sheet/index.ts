type BatchRow = Record<string, unknown>;

Component({
  properties: {
    visible: { type: Boolean, value: false },
    title: { type: String, value: '批量处理' },
    preview: { type: Object, value: null },
    result: { type: Object, value: null },
    loading: { type: Boolean, value: false },
    previewConfirmText: { type: String, value: '确认执行' },
    succeeded: { type: Number, value: 0 },
    failed: { type: Number, value: 0 },
    skipped: { type: Number, value: 0 },
    results: { type: Array, value: [] },
  },
  data: {
    viewTitle: '',
    subtitleText: '',
    confirmText: '',
    confirmDisabled: true,
    confirmDisabledHint: '',
    countItems: [] as BatchRow[],
    displayItems: [] as BatchRow[],
    summaryWarnings: [] as string[],
    mode: 'loading',
  },
  observers: {
    'visible,preview,result,loading,succeeded,failed,skipped,results'() {
      this.refresh();
    },
  },
  lifetimes: { attached() { this.refresh(); } },
  methods: {
    refresh() {
      const preview = (this.properties.preview || null) as BatchRow | null;
      const result = (this.properties.result || null) as BatchRow | null;
      const previewItems = (preview?.items || []) as BatchRow[];
      const resultRows = ((result?.results || this.properties.results || []) as BatchRow[]);
      const resultStatus = String(result?.status || '');
      let displayItems: BatchRow[] = [];
      let countItems: BatchRow[] = [];
      let summaryWarnings: string[] = [];
      let mode = 'loading';
      let confirmText = '';
      let confirmDisabled = true;
      let confirmDisabledHint = '';
      let viewTitle = this.properties.title;
      let subtitleText = '';

      if (result) {
        mode = 'result';
        viewTitle = `${this.properties.title}结果`;
        subtitleText = result.batchId ? `批次 ${String(result.batchId)}` : '';
        summaryWarnings = ((result.warnings || []) as unknown[]).map(String);
        displayItems = resultRows.map((item) => ({
          ...item,
          _label: item.documentNo || item.label || item.id || '—',
          _status: item.success ? '成功' : item.status === 'SKIPPED' ? '跳过' : '失败',
          _message: item.message || '',
          _tone: item.success ? 'success' : item.status === 'SKIPPED' ? 'warning' : 'error',
        }));
        const succeeded = Number(result.succeeded ?? this.properties.succeeded);
        const failed = Number(result.failed ?? this.properties.failed);
        const skipped = Number(result.skipped ?? this.properties.skipped);
        countItems = [
          { label: '成功', value: succeeded, tone: 'success' },
          { label: '失败', value: failed, tone: 'error' },
          { label: '跳过', value: skipped, tone: 'warning' },
        ];
        confirmText = resultStatus === 'PROCESSING'
          ? '查询执行结果'
          : failed > 0 ? '重新预检失败项' : '';
        confirmDisabled = !confirmText || this.properties.loading;
      } else if (preview) {
        mode = 'preview';
        viewTitle = `${this.properties.title}预检`;
        subtitleText = preview.expiresAt ? `本次校验有效期至 ${String(preview.expiresAt)}` : '';
        displayItems = previewItems.map((item) => {
          const reasons = [
            ...((item.blockingReasons || []) as unknown[]).map(String),
            ...((item.warnings || []) as unknown[]).map(String),
          ];
          return {
            ...item,
            _label: item.documentNo || item.label || item.id || '—',
            _status: item.eligible ? '可执行' : '已阻断',
            _message: reasons.join('；'),
            _tone: item.eligible ? 'success' : 'error',
          };
        });
        const total = Number(preview.total || 0);
        const eligible = Number(preview.eligible || 0);
        const blocked = Number(preview.blocked || 0);
        countItems = [
          { label: '选中', value: total, tone: 'default' },
          { label: '可执行', value: eligible, tone: 'success' },
          { label: '阻断', value: blocked, tone: 'error' },
        ];
        confirmText = this.properties.previewConfirmText;
        confirmDisabled = this.properties.loading || blocked > 0 || eligible === 0;
        confirmDisabledHint = this.properties.loading
          ? '正在服务端预检，请稍候'
          : blocked > 0 ? '请先取消勾选阻断项，再重新预检' : eligible === 0 ? '暂无可执行项' : '';
      } else {
        confirmDisabledHint = this.properties.loading ? '正在服务端预检，请稍候' : '';
      }

      this.setData({
        viewTitle,
        subtitleText,
        confirmText,
        confirmDisabled,
        confirmDisabledHint,
        countItems,
        displayItems,
        summaryWarnings,
        mode,
      });
    },
    close() {
      this.triggerEvent('close');
    },
    onConfirm() {
      if (this.properties.loading || this.data.confirmDisabled) return;
      if (this.data.mode === 'preview') {
        this.triggerEvent('execute', { preview: this.properties.preview });
      } else if (this.data.mode === 'result') {
        if ((this.properties.result as BatchRow | null)?.status === 'PROCESSING') {
          this.triggerEvent('query', { result: this.properties.result });
        } else {
          this.triggerEvent('retryfailed', { result: this.properties.result });
        }
      }
    },
    onItem(event: { currentTarget?: { dataset?: { index?: number } } }) {
      const index = Number(event.currentTarget?.dataset?.index);
      this.triggerEvent('select', { index, item: this.data.displayItems[index] });
    },
  },
});
