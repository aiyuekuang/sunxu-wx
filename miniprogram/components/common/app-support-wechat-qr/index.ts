Component({
  properties: {
    size: { type: Number, value: 256 },
    value: { type: String, value: "" },
    color: { type: String, value: "#111111" },
    bgColor: { type: String, value: "#ffffff" },
  },
  methods: {
    onTap() { this.triggerEvent("tap"); },
  },
});
