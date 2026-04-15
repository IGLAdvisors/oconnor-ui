import type { Preview } from "@storybook/react";
import "../src/styles/storybook.css";
import { applyTheme, defaultTheme, workspaceTheme } from "../src/themes";

const preview: Preview = {
  globalTypes: {
    theme: {
      name: "Theme",
      description: "Preview theme",
      defaultValue: "workspace-light",
      toolbar: {
        icon: "mirror",
        items: [
          { value: "default-light", title: "Default Light" },
          { value: "default-dark", title: "Default Dark" },
          { value: "workspace-light", title: "Workspace Light" },
          { value: "workspace-dark", title: "Workspace Dark" },
        ],
      },
    },
  },
  decorators: [
    (Story, context) => {
      const selection = context.globals.theme as
        | "default-light"
        | "default-dark"
        | "workspace-light"
        | "workspace-dark";
      const [themeName, mode] = selection.split("-") as ["default" | "workspace", "light" | "dark"];
      applyTheme(themeName === "workspace" ? workspaceTheme : defaultTheme, mode);
      return Story();
    },
  ],
  parameters: {
    layout: "padded",
    backgrounds: {
      default: "workspace-light",
      values: [
        { name: "workspace-light", value: "#f2f3f4" },
        { name: "workspace-dark", value: "#1d1f21" },
        { name: "default-light", value: "#ffffff" },
        { name: "default-dark", value: "#171717" },
      ],
    },
    controls: {
      expanded: true,
    },
  },
};

export default preview;
