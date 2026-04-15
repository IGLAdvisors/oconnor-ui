import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./components/ui/button";
import { EmptyState, PageHeader, Pill, ToolbarButton, ViewTabs } from "./hud-components";

const meta = {
  title: "HUD/Compatibility Components",
  component: PageHeader,
  tags: ["autodocs"],
  args: {
    title: "Page header",
  },
} satisfies Meta<typeof PageHeader>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Header: Story = {
  render: () => (
    <PageHeader
      title="Matter overview"
      subtitle="Compatibility surface for HUD pages that still consume the in-repo screen kit."
      actions={
        <>
          <ToolbarButton>Refresh</ToolbarButton>
          <Button>New matter</Button>
        </>
      }
    />
  ),
};

export const Empty: Story = {
  render: () => (
    <EmptyState
      title="No evidence yet"
      description="Upload a file or connect a source to start building the matter record."
      action={<Button>Add document</Button>}
    />
  ),
};

export const StatusPills: Story = {
  render: () => (
    <div className="flex gap-2">
      <Pill sentiment="healthy">Healthy</Pill>
      <Pill sentiment="caution">At risk</Pill>
      <Pill sentiment="risk">Blocked</Pill>
      <Pill sentiment="elevated">Escalated</Pill>
      <Pill sentiment="neutral">Neutral</Pill>
    </div>
  ),
};

export const TabsBar: Story = {
  render: () => {
    const [active, setActive] = useState("overview");
    return (
      <ViewTabs
        tabs={[
          { key: "overview", label: "Overview" },
          { key: "timeline", label: "Timeline" },
          { key: "tasks", label: "Tasks" },
        ]}
        activeTab={active}
        onTabChange={setActive}
      />
    );
  },
};
