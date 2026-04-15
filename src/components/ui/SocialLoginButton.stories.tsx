import type { Meta, StoryObj } from "@storybook/react";

import { SocialLoginButton } from "./social-login-button";

const meta = {
  title: "UI/SocialLoginButton",
  component: SocialLoginButton,
} satisfies Meta<typeof SocialLoginButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Google: Story = {
  args: {
    provider: "Google",
  },
};
