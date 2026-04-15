import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./button";
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle } from "./sheet";

const meta = {
  title: "UI/Sheet",
  component: Sheet,
  tags: ["autodocs"],
  args: {
    open: false,
    onOpenChange: () => {},
    children: null,
  },
} satisfies Meta<typeof Sheet>;

export default meta;

type Story = StoryObj<typeof meta>;

function SheetStory({ side }: { side: "right" | "left" | "bottom" }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open sheet</Button>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          side={side === "bottom" ? "right" : side}
          className={
            side === "bottom"
              ? "mt-auto h-auto max-w-none rounded-t-xl border-l-0 border-t"
              : undefined
          }
        >
          <SheetHeader>
            <SheetTitle>Review notes</SheetTitle>
          </SheetHeader>
          <div className="flex-1 space-y-3 p-6 text-sm text-muted-foreground">
            <p>
              Capture context, ownership, and follow-up items without leaving the current surface.
            </p>
            <p>This sheet can host inspector content, approvals, or quick-edit workflows.</p>
          </div>
          <div className="flex justify-end border-t border-border p-6 pt-4">
            <SheetClose className="rounded-md px-3 py-2 text-sm font-medium text-foreground transition hover:bg-muted">
              Close
            </SheetClose>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}

export const Right: Story = {
  render: () => <SheetStory side="right" />,
};

export const Left: Story = {
  render: () => <SheetStory side="left" />,
};

export const Bottom: Story = {
  render: () => <SheetStory side="bottom" />,
};
