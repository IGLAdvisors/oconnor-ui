import type { Meta, StoryObj } from "@storybook/react";

import { StepIndicator } from "./step-indicator";

const meta = {
  title: "UI/StepIndicator",
  component: StepIndicator,
} satisfies Meta<typeof StepIndicator>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    currentStep: 1,
    steps: [
      { key: "account", label: "Account" },
      { key: "workspace", label: "Workspace" },
      { key: "finish", label: "Finish" },
    ],
  },
};
