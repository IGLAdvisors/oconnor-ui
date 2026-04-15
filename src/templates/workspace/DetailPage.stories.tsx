import type { Meta, StoryObj } from "@storybook/react";

import { DetailPage } from "./DetailPage";

const meta = {
  title: "Templates/Workspace/DetailPage",
  component: DetailPage,
} satisfies Meta<typeof DetailPage>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Matter details",
    subtitle: "Denove v. Carrier",
    properties: <div className="text-sm text-muted-foreground">Key properties</div>,
    content: <div className="text-sm text-muted-foreground">Narrative content</div>,
    associations: <div className="text-sm text-muted-foreground">Related records</div>,
  },
};
