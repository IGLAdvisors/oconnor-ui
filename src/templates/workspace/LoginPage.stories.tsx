import type { Meta, StoryObj } from "@storybook/react";

import { LoginPage } from "./LoginPage";

const meta = {
  title: "Templates/Workspace/LoginPage",
  component: LoginPage,
} satisfies Meta<typeof LoginPage>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    appName: "HUD",
    socialProviders: [{ name: "Google", onClick: () => undefined }],
  },
};
