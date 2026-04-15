import type { Meta, StoryObj } from "@storybook/react";

import { SignupPage } from "./SignupPage";

const meta = {
  title: "Templates/Workspace/SignupPage",
  component: SignupPage,
} satisfies Meta<typeof SignupPage>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    appName: "HUD",
    socialProviders: [{ name: "Google", onClick: () => undefined }],
  },
};
