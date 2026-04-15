import type { Meta, StoryObj } from "@storybook/react";

import { Badge } from "../../components/ui/badge";
import { Card, CardContent } from "../../components/ui/card";
import { DashboardLayout } from "./DashboardLayout";

const meta = {
  title: "Templates/Workspace/DashboardLayout",
  component: DashboardLayout,
} satisfies Meta<typeof DashboardLayout>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Workspace dashboard",
    subtitle: "Overview of the current system state.",
    hero: (
      <Card>
        <CardContent className="flex items-center justify-between gap-4 pt-6">
          <div className="grid gap-1">
            <div className="text-sm text-muted-foreground">Health</div>
            <div className="text-lg font-medium text-foreground">All systems ready</div>
          </div>
          <Badge variant="success">Healthy</Badge>
        </CardContent>
      </Card>
    ),
    sections: [
      { key: "activity", title: "Recent activity", content: <div>Activity stream</div> },
      { key: "queue", title: "Queue", content: <div>Work queue</div> },
    ],
    sidebar: (
      <Card>
        <CardContent className="pt-6">Sidebar summary</CardContent>
      </Card>
    ),
  },
};
