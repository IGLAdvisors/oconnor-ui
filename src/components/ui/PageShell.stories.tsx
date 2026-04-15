import type { Meta, StoryObj } from "@storybook/react";

import { Card, CardContent } from "./card";
import { PageShell } from "./page-shell";

const meta = {
  title: "UI/PageShell",
  component: PageShell,
} satisfies Meta<typeof PageShell>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: (
      <Card>
        <CardContent className="pt-6">Centered page content</CardContent>
      </Card>
    ),
  },
  render: () => (
    <PageShell>
      <Card>
        <CardContent className="pt-6">Centered page content</CardContent>
      </Card>
    </PageShell>
  ),
};
