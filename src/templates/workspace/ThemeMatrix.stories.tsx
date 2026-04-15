import type { Meta, StoryObj } from "@storybook/react";

import { Card, CardContent } from "../../components/ui/card";
import { themeToStyleObject } from "../../themes";
import { defaultTheme } from "../../themes/default";
import { workspaceTheme } from "../../themes/workspace";
import { LoginPage } from "./LoginPage";
import { OnboardingWizard } from "./OnboardingWizard";
import { SignupPage } from "./SignupPage";

const meta = {
  title: "Templates/Workspace/ThemeMatrix",
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

const themes = [
  { label: "Default Light", theme: defaultTheme, mode: "light" as const },
  { label: "Default Dark", theme: defaultTheme, mode: "dark" as const },
  { label: "Workspace Light", theme: workspaceTheme, mode: "light" as const },
  { label: "Workspace Dark", theme: workspaceTheme, mode: "dark" as const },
];

const onboardingSteps = [
  {
    key: "role",
    label: "Role",
    description: "Tell the workspace how you operate.",
    content: (
      <Card>
        <CardContent className="pt-6 text-sm text-muted-foreground">
          Founder, counsel, operator, or advisor.
        </CardContent>
      </Card>
    ),
  },
  {
    key: "work",
    label: "Work",
    description: "Pick your primary workflow.",
    content: (
      <Card>
        <CardContent className="pt-6 text-sm text-muted-foreground">
          Matters, CRM, projects, or research.
        </CardContent>
      </Card>
    ),
  },
  {
    key: "connect",
    label: "Connect",
    description: "Choose what to connect first.",
    content: (
      <Card>
        <CardContent className="pt-6 text-sm text-muted-foreground">
          Email, files, and calendar integrations.
        </CardContent>
      </Card>
    ),
  },
  {
    key: "done",
    label: "Done",
    description: "Review and enter the workspace.",
    content: (
      <Card>
        <CardContent className="pt-6 text-sm text-muted-foreground">
          Setup summary and final confirmation.
        </CardContent>
      </Card>
    ),
  },
];

function ThemeFrame(props: {
  label: string;
  mode: "light" | "dark";
  theme: typeof defaultTheme;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-3">
      <div className="text-sm font-medium text-muted-foreground">{props.label}</div>
      <div
        className={
          props.mode === "dark"
            ? "dark rounded-3xl border border-border bg-background p-4"
            : "rounded-3xl border border-border bg-background p-4"
        }
        style={themeToStyleObject(props.theme, props.mode)}
      >
        {props.children}
      </div>
    </div>
  );
}

export const CompareTemplatesAcrossThemes: Story = {
  render: () => (
    <div className="grid gap-10">
      <section className="grid gap-4">
        <div className="grid gap-1">
          <h2 className="text-xl font-semibold">LoginPage</h2>
          <p className="text-sm text-muted-foreground">
            Same template under the default and workspace themes.
          </p>
        </div>
        <div className="grid gap-4 2xl:grid-cols-2">
          {themes.map((entry) => (
            <ThemeFrame key={`login-${entry.label}`} {...entry}>
              <LoginPage
                appName="HUD"
                socialProviders={[{ name: "Google", onClick: () => undefined }]}
              />
            </ThemeFrame>
          ))}
        </div>
      </section>

      <section className="grid gap-4">
        <div className="grid gap-1">
          <h2 className="text-xl font-semibold">SignupPage</h2>
          <p className="text-sm text-muted-foreground">
            The workspace theme should read cooler and more operational than the default theme.
          </p>
        </div>
        <div className="grid gap-4 2xl:grid-cols-2">
          {themes.map((entry) => (
            <ThemeFrame key={`signup-${entry.label}`} {...entry}>
              <SignupPage
                appName="HUD"
                socialProviders={[{ name: "Google", onClick: () => undefined }]}
              />
            </ThemeFrame>
          ))}
        </div>
      </section>

      <section className="grid gap-4">
        <div className="grid gap-1">
          <h2 className="text-xl font-semibold">OnboardingWizard</h2>
          <p className="text-sm text-muted-foreground">
            The same wizard should shift materially when the theme changes.
          </p>
        </div>
        <div className="grid gap-4 2xl:grid-cols-2">
          {themes.map((entry) => (
            <ThemeFrame key={`onboarding-${entry.label}`} {...entry}>
              <OnboardingWizard steps={onboardingSteps} />
            </ThemeFrame>
          ))}
        </div>
      </section>
    </div>
  ),
};
