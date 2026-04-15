import type { Meta, StoryObj } from "@storybook/react";

import { Input } from "../../components/ui/input";
import { FormField } from "../../components/ui/form-field";
import { SettingsPage } from "./SettingsPage";

const meta = {
  title: "Templates/Workspace/SettingsPage",
  component: SettingsPage,
} satisfies Meta<typeof SettingsPage>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Settings",
    subtitle: "Manage workspace preferences.",
    sections: [
      {
        key: "profile",
        title: "Profile",
        content: (
          <FormField label="Display name">
            <Input defaultValue="James O'Connor" />
          </FormField>
        ),
      },
    ],
  },
};
