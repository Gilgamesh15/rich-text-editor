import "../src/styles/globals.css";

import type { Preview } from "@storybook/nextjs";

const preview: Preview = {
  globalTypes: {
    themeMode: {
      name: "Theme",
      description: "Light/Dark toggle",
      defaultValue: "light",
      toolbar: {
        icon: "mirror",
        items: [
          { value: "light", title: "Light" },
          { value: "dark", title: "Dark" }
        ]
      }
    }
  },
  decorators: [
    (Story, context) => {
      const mode = context.globals.themeMode;
      const html = document.documentElement;

      if (mode === "dark") {
        html.classList.add("dark");
      } else {
        html.classList.remove("dark");
      }

      return <Story />;
    }
  ]
};

export default preview;
