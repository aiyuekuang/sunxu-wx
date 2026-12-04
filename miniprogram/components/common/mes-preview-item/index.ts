Component({
  properties: {
    title: { type: String, value: "" },
    description: { type: String, value: "" },
    meta: { type: String, value: "" },
    statusLabel: { type: String, value: "" },
    statusTone: { type: String, value: "normal" },
    sideLabel: { type: String, value: "" },
    first: { type: Boolean, value: false },
  },

  methods: {
    handleTap() {
      this.triggerEvent("open");
    },
  },
});
