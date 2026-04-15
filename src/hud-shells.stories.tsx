import { useMemo, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";

import { Badge } from "./components/ui/badge";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import {
  DashboardShell,
  FormShell,
  KanbanBoardShell,
  RecordDetailShell,
  SplitViewShell,
  TimelinePage,
} from "./hud-shells";
import {
  RecordListPage,
  RightPanel,
  type ActivityItem,
  type AssociationGroup,
  type DetailProperty,
  type RecordListColumn,
} from "./hud-screens";

type MatterRecord = {
  id: string;
  title: string;
  court: string;
  status: string;
  stage: string;
  claimCount: number;
  deadline: string;
  owner: string;
};

const matters: MatterRecord[] = [
  {
    id: "matter-denove-gd25",
    title: "O'Connor v. Denove et al.",
    court: "Allegheny County Court of Common Pleas",
    status: "active",
    stage: "service_of_process",
    claimCount: 11,
    deadline: "2026-05-15",
    owner: "James O'Connor",
  },
  {
    id: "matter-roman-tfrp",
    title: "Paul Roman TFRP matter",
    court: "IRS administrative review",
    status: "review",
    stage: "evidence_buildout",
    claimCount: 4,
    deadline: "2026-04-24",
    owner: "HUD Legal",
  },
  {
    id: "matter-igl-malpractice",
    title: "IGL malpractice recovery",
    court: "Delaware Chancery",
    status: "draft",
    stage: "claim_modeling",
    claimCount: 6,
    deadline: "2026-06-02",
    owner: "James O'Connor",
  },
];

const matterColumns: Array<RecordListColumn<MatterRecord>> = [
  { key: "title", label: "Matter", sortable: true },
  { key: "status", label: "Status", renderer: "status-pill" },
  { key: "stage", label: "Stage", renderer: "system-chip" },
  { key: "claimCount", label: "Claims", renderer: "number" },
  { key: "deadline", label: "Next deadline", renderer: "date-absolute" },
];

const detailProperties: DetailProperty[] = [
  { id: "court", label: "Court", value: "Allegheny County Court of Common Pleas" },
  { id: "status", label: "Status", value: "active", renderer: "status-pill" },
  { id: "stage", label: "Stage", value: "service_of_process", renderer: "system-chip" },
  { id: "lead", label: "Lead", value: "James O'Connor" },
];

const detailActivities: ActivityItem[] = [
  {
    id: "act-1",
    actor: "HUD Legal",
    action: "Filed complaint summary",
    timeLabel: "2h ago",
    description: "Updated service notes and linked the Roman damages memo.",
  },
  {
    id: "act-2",
    actor: "James O'Connor",
    action: "Reviewed evidence queue",
    timeLabel: "Yesterday",
  },
];

const detailAssociations: AssociationGroup[] = [
  {
    id: "assoc-claims",
    title: "Claims",
    count: 3,
    items: [
      { id: "claim-1", title: "Breach of fiduciary duty", meta: "Strength 0.85" },
      { id: "claim-2", title: "Minority oppression", meta: "Strength 0.78" },
      { id: "claim-3", title: "Legal malpractice", meta: "Strength 0.72" },
    ],
  },
  {
    id: "assoc-refs",
    title: "Linked references",
    count: 2,
    items: [
      { id: "ref-1", title: "Paul Roman", subtitle: "Entity" },
      { id: "ref-2", title: "TFRP memo", subtitle: "Document" },
    ],
  },
];

const timelineEvents = [
  {
    id: "evt-complaint",
    date: "2026-03-19",
    title: "Complaint filed",
    type: "filing",
    description: "Core complaint filed in Allegheny County with 11 modeled claims.",
    significance: "high" as const,
    linkedRefs: ["Denove matter", "Claim map"],
  },
  {
    id: "evt-service",
    date: "2026-04-01",
    title: "Service attempted",
    type: "service",
    description: "Initial service package delivered and logged for defendant counsel.",
    significance: "medium" as const,
    linkedRefs: ["Service packet"],
  },
  {
    id: "evt-roman",
    date: "2026-04-11",
    title: "Paul Roman interview",
    type: "interview",
    description: "Captured TFRP timeline and cross-linked damages assertions.",
    significance: "high" as const,
    linkedRefs: ["Paul Roman", "TFRP evidence set"],
  },
];

function RecordInteractionStory() {
  const [selectedId, setSelectedId] = useState<string | null>("matter-denove-gd25");
  const [expanded, setExpanded] = useState(false);

  const selected = useMemo(
    () => matters.find((record) => record.id === selectedId) ?? null,
    [selectedId],
  );

  return (
    <div
      style={{
        position: "relative",
        minHeight: 640,
        display: "flex",
        border: "0.5px solid hsl(var(--border))",
        borderRadius: 12,
        overflow: "hidden",
        background: "hsl(var(--background))",
      }}
    >
      <RecordListPage
        title="Matters"
        subtitle="Shared list shell using realistic HUD legal records."
        records={matters}
        columns={matterColumns}
        selectedRowId={selectedId}
        onRowClick={(record) => {
          setSelectedId(record.id);
          setExpanded(false);
        }}
        quickFilters={[
          { key: "all", label: "All", count: 3 },
          { key: "active", label: "Active", count: 1 },
          { key: "review", label: "Review", count: 1 },
        ]}
        activeQuickFilterKey="all"
        actions={[{ key: "new", label: "Create matter", onClick: () => undefined }]}
      />
      <RightPanel
        isOpen={Boolean(selected)}
        isExpanded={expanded}
        onClose={() => setSelectedId(null)}
        onToggleExpand={() => setExpanded((value) => !value)}
        overlay
      >
        {selected ? (
          <RecordDetailShell
            title={selected.title}
            subtitle={selected.court}
            statusBadge={selected.status}
            mode={expanded ? "full" : "compact"}
            tabs={[
              { key: "overview", label: "Overview" },
              { key: "timeline", label: "Timeline" },
              { key: "tasks", label: "Tasks" },
              { key: "files", label: "Files" },
            ]}
            activeTabKey="overview"
            onTabChange={() => undefined}
            properties={detailProperties}
            activities={detailActivities}
            associations={detailAssociations}
            actions={
              <>
                <Badge variant="outline">Drawer preview</Badge>
                <Button size="sm" variant="outline">
                  Open full page
                </Button>
              </>
            }
            footer={
              <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
                <Button variant="outline" size="sm">
                  Review timeline
                </Button>
                <Button size="sm">Open full page</Button>
              </div>
            }
          />
        ) : null}
      </RightPanel>
    </div>
  );
}

const meta = {
  title: "HUD/Shell Foundation",
  component: RecordDetailShell,
  tags: ["autodocs"],
  args: {
    title: "Record detail",
    properties: [],
  },
} satisfies Meta<typeof RecordDetailShell>;

export default meta;

type Story = StoryObj<typeof meta>;

export const InteractionDemo: Story = {
  render: () => <RecordInteractionStory />,
};

export const DetailShellFull: Story = {
  render: () => (
    <RecordDetailShell
      title="O'Connor v. Denove et al."
      subtitle="Allegheny County Court of Common Pleas"
      statusBadge="active"
      mode="full"
      tabs={[
        { key: "overview", label: "Overview" },
        { key: "timeline", label: "Timeline" },
        { key: "tasks", label: "Tasks" },
      ]}
      activeTabKey="overview"
      onTabChange={() => undefined}
      properties={detailProperties}
      activities={detailActivities}
      associations={detailAssociations}
      actions={<Button size="sm">Share matter</Button>}
    />
  ),
};

export const DashboardShellDemo: Story = {
  render: () => (
    <DashboardShell
      title="Matter command center"
      subtitle="Operational shell for legal work with metrics, blockers, and next actions."
      actions={<Button>Create task</Button>}
      metrics={[
        { key: "matters", label: "Open matters", value: 12 },
        { key: "deadlines", label: "Critical deadlines", value: 2 },
        { key: "evidence", label: "Evidence waiting review", value: 18 },
      ]}
      sections={[
        {
          key: "focus",
          title: "Today",
          subtitle: "What needs action now",
          span: 2,
          content: (
            <div style={{ display: "grid", gap: 10 }}>
              <div>Prepare response to preliminary objections.</div>
              <div>Review Roman TFRP evidence gaps before Friday.</div>
            </div>
          ),
        },
        {
          key: "risks",
          title: "Risks",
          content: (
            <div style={{ display: "grid", gap: 8 }}>
              <Badge variant="destructive">Paul Roman SOL expires in 17 days</Badge>
              <Badge variant="warning">Two affidavits still unsigned</Badge>
            </div>
          ),
        },
      ]}
    />
  ),
};

export const FormShellDemo: Story = {
  render: () => (
    <FormShell
      title="Create matter"
      subtitle="Long-scroll intake shell based on the legal matter creation flow."
      sections={[
        {
          key: "matter-basics",
          title: "Matter basics",
          description: "Anchor fields that identify the record everywhere else in HUD.",
          fields: [
            {
              key: "title",
              label: "Matter title",
              input: <Input id="title" defaultValue="O'Connor v. Denove et al." />,
            },
            {
              key: "court",
              label: "Court",
              input: <Input id="court" defaultValue="Allegheny County Court of Common Pleas" />,
            },
          ],
        },
        {
          key: "claims",
          title: "Claims",
          description: "Capture the starting theory set and risk profile.",
          fields: [
            {
              key: "claim-summary",
              label: "Claim summary",
              description: "List the primary modeled claims for opening review.",
              input: (
                <textarea
                  id="claim-summary"
                  defaultValue="Breach of fiduciary duty; minority oppression; legal malpractice."
                  style={{
                    minHeight: 120,
                    resize: "vertical",
                    padding: 12,
                    borderRadius: 8,
                    border: "0.5px solid hsl(var(--border))",
                    background: "hsl(var(--background))",
                  }}
                />
              ),
            },
          ],
        },
      ]}
      validationSummary={
        <Badge variant="warning">One required section still needs a jurisdiction contact.</Badge>
      }
      aside={<Badge variant="outline">Clio-style sticky nav</Badge>}
      primaryActionLabel="Create matter"
      secondaryAction={
        <Button variant="outline" type="button">
          Save draft
        </Button>
      }
    />
  ),
};

export const TimelinePageDemo: Story = {
  render: () => (
    <TimelinePage
      title="Matter timeline"
      subtitle="Chronological evidence and filing activity with significance markers."
      actions={<Button variant="outline">Filter events</Button>}
      events={timelineEvents}
    />
  ),
};

export const KanbanBoardShellDemo: Story = {
  render: () => (
    <KanbanBoardShell
      title="Claim pipeline"
      subtitle="Same matter data rendered as a board."
      columns={[
        {
          key: "triage",
          title: "Triage",
          cards: [{ id: "claim-a", title: "Roman TFRP exposure", priority: "high", tags: ["tax"] }],
        },
        {
          key: "active",
          title: "Active",
          cards: [
            {
              id: "claim-b",
              title: "Breach of fiduciary duty",
              priority: "high",
              dueDate: "2026-04-24",
            },
          ],
        },
        {
          key: "proof",
          title: "Proof building",
          cards: [
            {
              id: "claim-c",
              title: "Minority oppression",
              priority: "medium",
              tags: ["damages", "evidence"],
            },
          ],
        },
      ]}
    />
  ),
};

export const SplitViewShellDemo: Story = {
  render: () => (
    <SplitViewShell
      title="My Tasks"
      subtitle="Two-pane work queue with persistent inspector."
      sections={[
        {
          key: "today",
          title: "Today",
          records: matters,
        },
      ]}
      columns={matterColumns}
      selectedId="matter-denove-gd25"
      detailContent={
        <RecordDetailShell
          title="Review service attempt"
          subtitle="Assigned to James O'Connor"
          statusBadge="in_progress"
          properties={[
            { id: "matter", label: "Matter", value: "O'Connor v. Denove et al." },
            { id: "priority", label: "Priority", value: "high", renderer: "priority-pill" },
            { id: "deadline", label: "Due", value: "2026-04-24", renderer: "date-absolute" },
          ]}
        />
      }
    />
  ),
};
