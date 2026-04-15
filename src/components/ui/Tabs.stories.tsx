import type { Meta, StoryObj } from "@storybook/react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs";

const meta = {
  title: "UI/Tabs",
  component: Tabs,
  tags: ["autodocs"],
} satisfies Meta<typeof Tabs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  render: () => (
    <Tabs defaultValue="overview" className="w-[420px]">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="timeline">Timeline</TabsTrigger>
        <TabsTrigger value="documents">Documents</TabsTrigger>
      </TabsList>
      <TabsContent value="overview" className="rounded-lg border border-border p-4">
        Overview tab content
      </TabsContent>
      <TabsContent value="timeline" className="rounded-lg border border-border p-4">
        Timeline tab content
      </TabsContent>
      <TabsContent value="documents" className="rounded-lg border border-border p-4">
        Documents tab content
      </TabsContent>
    </Tabs>
  ),
};

export const WithContent: Story = {
  render: () => (
    <Tabs defaultValue="active" className="w-[520px]">
      <TabsList>
        <TabsTrigger value="active">Active</TabsTrigger>
        <TabsTrigger value="queued">Queued</TabsTrigger>
        <TabsTrigger value="archive">Archive</TabsTrigger>
      </TabsList>
      <TabsContent value="active" className="rounded-xl border border-border bg-card p-4">
        <p className="text-sm font-medium text-foreground">Active workflows</p>
        <p className="mt-1 text-sm text-muted-foreground">
          12 live automations are currently monitoring approvals and deadlines.
        </p>
      </TabsContent>
      <TabsContent value="queued" className="rounded-xl border border-border bg-card p-4">
        <p className="text-sm font-medium text-foreground">Queued runs</p>
        <p className="mt-1 text-sm text-muted-foreground">
          4 jobs are waiting on upstream integrations before execution.
        </p>
      </TabsContent>
      <TabsContent value="archive" className="rounded-xl border border-border bg-card p-4">
        <p className="text-sm font-medium text-foreground">Archive</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Historical runs remain available for audit and replay.
        </p>
      </TabsContent>
    </Tabs>
  ),
};
