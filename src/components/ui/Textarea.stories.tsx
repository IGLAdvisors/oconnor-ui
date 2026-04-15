import type { Meta, StoryObj } from "@storybook/react";
import { Textarea } from "./textarea";

const meta = {
  title: "UI/Textarea",
  component: Textarea,
  tags: ["autodocs"],
  args: {
    className: "w-[360px]",
  },
} satisfies Meta<typeof Textarea>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    defaultValue: "Draft the next approval summary for the litigation workspace.",
  },
};

export const WithPlaceholder: Story = {
  args: {
    placeholder: "Add internal notes for the review team...",
  },
};

export const Disabled: Story = {
  args: {
    defaultValue: "This field is locked while the task is being processed.",
    disabled: true,
  },
};
