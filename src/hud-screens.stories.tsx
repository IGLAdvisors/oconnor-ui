import { useMemo, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./components/ui/button";
import {
  DashboardPage,
  KanbanBoard,
  type RecordListColumn,
  RecordListPage,
  RecordDetailContent,
  RightPanel,
  SplitListDetailPage,
} from "./hud-screens";

type MatterRecord = {
  id: string;
  title: string;
  status: string;
  owner: string;
  deadline: string;
};

const matterRecords: MatterRecord[] = [
  {
    id: "m-1",
    title: "O'Connor v. Denove",
    status: "active",
    owner: "James",
    deadline: "2026-05-10",
  },
  {
    id: "m-2",
    title: "Roman advisory dispute",
    status: "review",
    owner: "HUD",
    deadline: "2026-05-18",
  },
  {
    id: "m-3",
    title: "Fiduciary damages analysis",
    status: "draft",
    owner: "James",
    deadline: "2026-06-02",
  },
];

const columns: Array<RecordListColumn<MatterRecord>> = [
  { key: "title", label: "Matter", sortable: true },
  { key: "status", label: "Status", renderer: "status-pill" },
  { key: "owner", label: "Owner" },
  { key: "deadline", label: "Deadline", renderer: "date-absolute" },
];

const meta = {
  title: "HUD/Screen Compatibility",
  component: DashboardPage,
  tags: ["autodocs"],
  args: {
    title: "Dashboard",
    sections: [],
  },
} satisfies Meta<typeof DashboardPage>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Dashboard: Story = {
  render: () => (
    <DashboardPage
      title="Legal dashboard"
      subtitle="Reusable dashboard shell for HUD route migrations."
      actions={<Button>New task</Button>}
      metrics={[
        { key: "open", label: "Open matters", value: 12 },
        { key: "deadlines", label: "Upcoming deadlines", value: 3 },
      ]}
      sections={[
        {
          key: "summary",
          title: "Summary",
          content: (
            <div className="text-sm text-muted-foreground">
              Three matters need review this week.
            </div>
          ),
          span: 2,
        },
        {
          key: "activity",
          title: "Activity",
          content: (
            <div className="text-sm text-muted-foreground">
              Last filing processed 42 minutes ago.
            </div>
          ),
        },
      ]}
    />
  ),
};

export const RecordList: Story = {
  render: () => {
    const [selectedId, setSelectedId] = useState<string | null>("m-1");
    const selected = useMemo(
      () => matterRecords.find((record) => record.id === selectedId) ?? null,
      [selectedId],
    );

    return (
      <div className="flex min-h-[520px]">
        <RecordListPage
          title="Matters"
          subtitle="Shared record list shell"
          records={matterRecords}
          columns={columns}
          selectedRowId={selectedId}
          onRowClick={(record) => setSelectedId(record.id)}
          quickFilters={[
            { key: "all", label: "All", count: 3 },
            { key: "active", label: "Active", count: 1 },
          ]}
          activeQuickFilterKey="all"
        />
        <RightPanel isOpen={Boolean(selected)} onClose={() => setSelectedId(null)}>
          {selected ? (
            <RecordDetailContent
              title={selected.title}
              subtitle={selected.owner}
              statusBadge={selected.status}
              properties={[
                { id: "status", label: "Status", value: selected.status, renderer: "status-pill" },
                {
                  id: "deadline",
                  label: "Deadline",
                  value: selected.deadline,
                  renderer: "date-absolute",
                },
              ]}
              activities={[
                { id: "a-1", actor: "HUD", action: "Updated timeline", timeLabel: "2h ago" },
              ]}
            />
          ) : null}
        </RightPanel>
      </div>
    );
  },
};

export const SplitView: Story = {
  render: () => (
    <SplitListDetailPage
      title="My tasks"
      subtitle="Persistent split-list workspace"
      sections={[{ key: "today", title: "Today", records: matterRecords }]}
      columns={columns}
      selectedId="m-1"
      detailContent={
        <RecordDetailContent
          title="O'Connor v. Denove"
          subtitle="Selected task detail"
          properties={[
            { id: "status", label: "Status", value: "active", renderer: "status-pill" },
            { id: "owner", label: "Owner", value: "James" },
          ]}
        />
      }
    />
  ),
};

export const Kanban: Story = {
  render: () => (
    <KanbanBoard
      title="Pipeline"
      columns={[
        {
          key: "todo",
          title: "To do",
          cards: [{ id: "1", title: "Review service attempt", priority: "high" }],
        },
        {
          key: "doing",
          title: "In progress",
          cards: [{ id: "2", title: "Draft response brief", dueDate: "2026-04-20" }],
        },
        {
          key: "done",
          title: "Done",
          cards: [{ id: "3", title: "Evidence inventory", tags: ["complete"] }],
        },
      ]}
    />
  ),
};
