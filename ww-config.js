export default {
  editor: {
    label: {
      en: "Streak Button",
    },
  },
  properties: {
    streakCount: {
      label: {
        en: "Streak Count",
      },
      type: "Number",
      min: 0,
      max: 9999,
      step: 1,
      defaultValue: 7,
      bindable: true,
    },
    label: {
      label: {
        en: "Label",
      },
      type: "Text",
      defaultValue: "Day Streak",
      bindable: true,
    },
    primaryColor: {
      label: {
        en: "Primary Color",
      },
      type: "Color",
      defaultValue: "#ff6b00",
      bindable: true,
    },
    accentColor: {
      label: {
        en: "Accent Color",
      },
      type: "Color",
      defaultValue: "#fbbf24",
      bindable: true,
    },
    backgroundColor: {
      label: {
        en: "Background Color",
      },
      type: "Color",
      defaultValue: "#ffffff",
      bindable: true,
    },
    textColor: {
      label: {
        en: "Text Color",
      },
      type: "Color",
      defaultValue: "#1f2937",
      bindable: true,
    },
    size: {
      label: {
        en: "Size",
      },
      type: "Number",
      min: 60,
      max: 200,
      step: 5,
      defaultValue: 100,
      bindable: true,
    },
    showIcon: {
      label: {
        en: "Show Fire Icon",
      },
      type: "OnOff",
      defaultValue: true,
      bindable: true,
    },
    iconSize: {
      label: {
        en: "Fire Icon Size",
      },
      type: "Number",
      min: 20,
      max: 60,
      step: 1,
      defaultValue: 35,
      bindable: true,
    },
    animated: {
      label: {
        en: "Animated",
      },
      type: "OnOff",
      defaultValue: true,
      bindable: true,
    },
  },
  triggerEvents: [
    {
      name: "click",
      label: { en: "On Click" },
      event: { streakCount: 0 }
    },
  ],
};
