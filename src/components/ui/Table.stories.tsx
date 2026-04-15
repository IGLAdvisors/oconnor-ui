import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "./badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./table";

const meta = {
  title: "UI/Table",
  component: Table,
  tags: ["autodocs"],
} satisfies Meta<typeof Table>;

export default meta;

type Story = StoryObj<typeof meta>;

const rows = [
  {
    name: "Paul Roman",
    email: "paul@romanadvisory.com",
    role: "Tax Counsel",
    status: "Active",
  },
  {
    name: "Andrea Mills",
    email: "andrea@hud.local",
    role: "Operations Lead",
    status: "Review",
  },
  {
    name: "Miles Chan",
    email: "miles@hud.local",
    role: "CRM Owner",
    status: "Active",
  },
  {
    name: "Jenna Ortiz",
    email: "jenna@hud.local",
    role: "Content Strategist",
    status: "Pending",
  },
  {
    name: "Noah Price",
    email: "noah@hud.local",
    role: "Workflow Analyst",
    status: "Paused",
  },
];

function statusVariant(status: string): "default" | "success" | "warning" | "destructive" | "info" {
  switch (status) {
    case "Active":
      return "success";
    case "Review":
      return "info";
    case "Pending":
      return "warning";
    case "Paused":
      return "destructive";
    default:
      return "default";
  }
}

export const Default: Story = {
  render: () => (
    <div className="w-[760px] rounded-xl border border-border bg-card p-4 shadow-sm">
      <div className="mb-4 flex items-end justify-between">
        <div>
          <p className="text-sm font-semibold text-foreground">Team directory</p>
          <p className="text-sm text-muted-foreground">
            Sample HUD data table showing a realistic roster view.
          </p>
        </div>
        <Badge variant="secondary">5 records</Badge>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.email}>
              <TableCell className="font-medium text-foreground">{row.name}</TableCell>
              <TableCell className="text-muted-foreground">{row.email}</TableCell>
              <TableCell>{row.role}</TableCell>
              <TableCell>
                <Badge variant={statusVariant(row.status)}>{row.status}</Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  ),
};
