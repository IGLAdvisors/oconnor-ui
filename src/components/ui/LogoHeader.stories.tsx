import type { Meta, StoryObj } from "@storybook/react";

import { LogoHeader } from "./logo-header";

const meta = {
  title: "UI/LogoHeader",
  component: LogoHeader,
} satisfies Meta<typeof LogoHeader>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "HUD",
    subtitle: "Sign in to your workspace",
    logo: (
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-sm font-medium">
        H
      </span>
    ),
  },
};
