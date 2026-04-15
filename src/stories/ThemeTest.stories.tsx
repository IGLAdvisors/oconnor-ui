import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";

import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Divider } from "../components/ui/divider";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../components/ui/dialog";
import { FormField } from "../components/ui/form-field";
import { Input } from "../components/ui/input";
import { PasswordInput } from "../components/ui/password-input";
import { Progress } from "../components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { SocialLoginButton } from "../components/ui/social-login-button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { themeToStyleObject } from "../themes/apply";
import { defaultTheme } from "../themes/default";
import { workspaceTheme } from "../themes/workspace";

const meta = {
  title: "Foundation/ThemeTest",
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

function DialogPreview() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">Open dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Workspace dialog</DialogTitle>
          <DialogDescription>
            Dialog styling should inherit the active theme variables.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="ghost" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={() => setOpen(false)}>Confirm</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function ThemePanel({
  label,
  theme,
  mode,
}: {
  label: string;
  theme: typeof defaultTheme;
  mode: "light" | "dark";
}) {
  return (
    <div
      className={
        mode === "dark"
          ? "dark rounded-2xl border border-border bg-background p-4"
          : "rounded-2xl border border-border bg-background p-4"
      }
      style={themeToStyleObject(theme, mode)}
    >
      <div className="mb-4 text-sm font-medium text-muted-foreground">{label}</div>
      <div className="grid gap-4">
        <div className="flex flex-wrap gap-2">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Danger</Button>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <FormField label="Input">
            <Input placeholder="Type here..." />
          </FormField>
          <FormField label="Password">
            <PasswordInput placeholder="Password" />
          </FormField>
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="success">Success</Badge>
          <Badge variant="warning">Warning</Badge>
          <Badge variant="destructive">Destructive</Badge>
          <Badge variant="outline">Outline</Badge>
        </div>
        <SocialLoginButton provider="Google" />
        <Divider label="or" />
        <DialogPreview />
        <Tabs defaultValue="table">
          <TabsList>
            <TabsTrigger value="table">Table</TabsTrigger>
            <TabsTrigger value="details">Details</TabsTrigger>
          </TabsList>
          <TabsContent value="table">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>Workspace</TableCell>
                  <TableCell>Ready</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TabsContent>
          <TabsContent value="details">
            <Card>
              <CardHeader>
                <CardTitle>Card</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-3">
                <Select defaultValue="one">
                  <SelectTrigger>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="one">One</SelectItem>
                    <SelectItem value="two">Two</SelectItem>
                  </SelectContent>
                </Select>
                <Progress value={64} />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

export const AllThemes: Story = {
  render: () => (
    <div className="grid gap-4 xl:grid-cols-2">
      <ThemePanel label="Default Light" theme={defaultTheme} mode="light" />
      <ThemePanel label="Default Dark" theme={defaultTheme} mode="dark" />
      <ThemePanel label="Workspace Light" theme={workspaceTheme} mode="light" />
      <ThemePanel label="Workspace Dark" theme={workspaceTheme} mode="dark" />
    </div>
  ),
};
