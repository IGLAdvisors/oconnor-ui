# oconnor-ui

A theme-agnostic React component library built on shadcn/Radix with swappable design presets and page templates.

## Features

- shadcn-compatible token contract
- Theme presets with light and dark modes
- Page templates for auth and workspace surfaces
- Zero hardcoded colors in component and template code
- CSS-variable-driven styling across components, templates, and themes

## Quick start

```bash
npm install oconnor-ui
```

```tsx
import { Button, Card, Input } from "oconnor-ui";
import { applyTheme, workspaceTheme } from "oconnor-ui/themes";
import "oconnor-ui/styles.css";

applyTheme(workspaceTheme, "system");

export function App() {
  return (
    <Card>
      <Input placeholder="Search..." />
      <Button>Submit</Button>
    </Card>
  );
}
```

## Themes

| Theme | Description |
| --- | --- |
| `defaultTheme` | Clean neutral baseline |
| `workspaceTheme` | Warm, productivity-focused preset |

```tsx
import { applyTheme, workspaceTheme } from "oconnor-ui/themes";

applyTheme(workspaceTheme, "light");
```

## Templates

Templates are pure presentational compositions with no router or data-fetching dependencies.

```tsx
import {
  DashboardLayout,
  DetailPage,
  ListPage,
  LoginPage,
  OnboardingWizard,
  SettingsPage,
  SignupPage,
} from "oconnor-ui/templates";
```

## Components

- Button, Input, Card, Badge, Dialog, Select, Tabs, Table
- SocialLoginButton, PasswordInput, Divider
- StepIndicator, FormField, PageShell, LogoHeader

## License

MIT
