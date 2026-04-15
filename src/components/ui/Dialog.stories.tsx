import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./dialog";
import { Input } from "./input";
import { Label } from "./label";

const meta = {
  title: "UI/Dialog",
  component: Dialog,
  tags: ["autodocs"],
  args: {
    open: false,
    onOpenChange: () => {},
    children: null,
  },
} satisfies Meta<typeof Dialog>;

export default meta;

type Story = StoryObj<typeof meta>;

function BasicDialogStory() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>Open dialog</Button>
      </DialogTrigger>
      <DialogContent className="max-w-md p-6">
        <DialogHeader>
          <DialogTitle>Confirm archive</DialogTitle>
          <DialogDescription>
            This will move the selected records into the archive surface.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="mt-6">
          <DialogClose asChild>
            <Button variant="ghost">Cancel</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button>Archive</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function FormDialogStory() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">New contact</Button>
      </DialogTrigger>
      <DialogContent className="max-w-lg p-6">
        <DialogHeader>
          <DialogTitle>Create contact</DialogTitle>
          <DialogDescription>
            Capture the essentials before opening the full CRM record.
          </DialogDescription>
        </DialogHeader>
        <div className="mt-6 grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="contact-name">Name</Label>
            <Input id="contact-name" placeholder="Paul Roman" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="contact-email">Email</Label>
            <Input id="contact-email" type="email" placeholder="paul@romanadvisory.com" />
          </div>
        </div>
        <DialogFooter className="mt-6">
          <DialogClose asChild>
            <Button variant="ghost">Close</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button>Save contact</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function FooterActionsStory() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">Review actions</Button>
      </DialogTrigger>
      <DialogContent className="max-w-lg p-6">
        <DialogHeader>
          <DialogTitle>Resolve approval</DialogTitle>
          <DialogDescription>
            Choose whether to approve the submission or send it back for revisions.
          </DialogDescription>
        </DialogHeader>
        <div className="mt-6 rounded-lg border border-border/70 bg-muted/40 p-4 text-sm text-muted-foreground">
          The filing package is ready for final review and has no blocking comments.
        </div>
        <DialogFooter className="mt-6">
          <DialogClose asChild>
            <Button variant="ghost">Needs changes</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button>Approve</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export const Basic: Story = {
  render: () => <BasicDialogStory />,
};

export const WithFormContent: Story = {
  render: () => <FormDialogStory />,
};

export const WithFooterActions: Story = {
  render: () => <FooterActionsStory />,
};
