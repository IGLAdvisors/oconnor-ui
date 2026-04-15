import type { Meta, StoryObj } from "@storybook/react";
import { Select } from "./select";

const meta = {
  title: "UI/Select",
  component: Select,
  tags: ["autodocs"],
} satisfies Meta<typeof Select>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  render: () => (
    <Select className="w-[240px]" defaultValue="legal">
      <option value="legal">Legal</option>
      <option value="crm">CRM</option>
      <option value="ops">Operations</option>
    </Select>
  ),
};

export const WithPlaceholder: Story = {
  render: () => (
    <Select className="w-[240px]" defaultValue="">
      <option value="" disabled>
        Choose a workspace
      </option>
      <option value="legal">Legal</option>
      <option value="crm">CRM</option>
      <option value="ops">Operations</option>
    </Select>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Select className="w-[240px]" defaultValue="legal" disabled>
      <option value="legal">Legal</option>
      <option value="crm">CRM</option>
      <option value="ops">Operations</option>
    </Select>
  ),
};
