import type { Meta, StoryObj } from "@storybook/react";

import { Card, CardContent } from "../../components/ui/card";
import { OnboardingWizard } from "./OnboardingWizard";

const meta = {
  title: "Templates/Workspace/OnboardingWizard",
  component: OnboardingWizard,
} satisfies Meta<typeof OnboardingWizard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    steps: [
      {
        key: "profile",
        label: "Profile",
        description: "Set your account basics.",
        content: (
          <Card>
            <CardContent className="pt-6">Profile setup content</CardContent>
          </Card>
        ),
      },
      {
        key: "workspace",
        label: "Workspace",
        description: "Configure your team defaults.",
        content: (
          <Card>
            <CardContent className="pt-6">Workspace setup content</CardContent>
          </Card>
        ),
      },
      {
        key: "done",
        label: "Finish",
        description: "Review and continue.",
        content: (
          <Card>
            <CardContent className="pt-6">Final review content</CardContent>
          </Card>
        ),
      },
    ],
  },
};
