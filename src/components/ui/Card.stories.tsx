import type { Meta, StoryObj } from "@storybook/react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./card";
import { Button } from "./button";

const meta = {
  title: "UI/Card",
  component: Card,
  tags: ["autodocs"],
} satisfies Meta<typeof Card>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Card className="w-[360px]">
      <CardContent className="p-6">
        <div className="space-y-2">
          <p className="text-sm font-medium text-foreground">Matter overview</p>
          <p className="text-sm text-muted-foreground">
            Track active deadlines, filings, and approvals from a single surface.
          </p>
        </div>
      </CardContent>
    </Card>
  ),
};

export const WithSections: Story = {
  render: () => (
    <Card className="w-[420px]">
      <CardHeader>
        <CardTitle>Paul Roman</CardTitle>
        <CardDescription>Tax Counsel · Roman Advisory</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="rounded-lg border border-border/70 bg-muted/40 p-3">
          <p className="text-sm font-medium text-foreground">Current focus</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Reviewing audit findings and prioritizing route parity for Sprint 1.
          </p>
        </div>
      </CardContent>
      <CardFooter className="justify-end gap-2">
        <Button variant="ghost">Dismiss</Button>
        <Button>Open matter</Button>
      </CardFooter>
    </Card>
  ),
};
