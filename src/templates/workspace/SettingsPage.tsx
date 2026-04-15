import type { ReactNode } from "react";

import { Button } from "../../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";

export interface SettingsSection {
  key: string;
  title: string;
  description?: string;
  content: ReactNode;
}

export interface SettingsPageProps {
  title: string;
  subtitle?: string;
  sections: SettingsSection[];
  aside?: ReactNode;
  onSave?: () => void;
}

export function SettingsPage({ title, subtitle, sections, aside, onSave }: SettingsPageProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
      <aside className="grid gap-3">
        <Card>
          <CardHeader>
            <CardTitle>Sections</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-2">
            {sections.map((section) => (
              <a
                key={section.key}
                href={`#${section.key}`}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {section.title}
              </a>
            ))}
          </CardContent>
        </Card>
        {aside}
      </aside>
      <div className="grid gap-6">
        <div className="grid gap-2">
          <h1 className="text-2xl font-medium text-foreground">{title}</h1>
          {subtitle ? <p className="text-sm text-muted-foreground">{subtitle}</p> : null}
        </div>
        {sections.map((section) => (
          <Card key={section.key} id={section.key}>
            <CardHeader>
              <CardTitle>{section.title}</CardTitle>
              {section.description ? (
                <p className="text-sm text-muted-foreground">{section.description}</p>
              ) : null}
            </CardHeader>
            <CardContent>{section.content}</CardContent>
          </Card>
        ))}
        <div className="flex justify-end">
          <Button onClick={onSave}>Save changes</Button>
        </div>
      </div>
    </div>
  );
}
