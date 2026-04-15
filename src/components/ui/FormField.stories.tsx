import type { Meta, StoryObj } from "@storybook/react";

import { Input } from "./input";
import { FormField } from "./form-field";

const meta = {
  title: "UI/FormField",
  component: FormField,
} satisfies Meta<typeof FormField>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Email",
    description: "Use your work email.",
    children: <Input placeholder="james@example.com" />,
  },
  render: () => (
    <FormField label="Email" description="Use your work email.">
      <Input placeholder="james@example.com" />
    </FormField>
  ),
};
