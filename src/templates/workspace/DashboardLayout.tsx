import type { ReactNode } from "react";

import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";

export interface DashboardLayoutProps {
  title: string;
  subtitle?: string;
  hero?: ReactNode;
  sidebar?: ReactNode;
  sections?: Array<{ key: string; title: string; content: ReactNode }>;
}

export function DashboardLayout({
  title,
  subtitle,
  hero,
  sidebar,
  sections = [],
}: DashboardLayoutProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
      <div className="grid gap-6">
        <div className="grid gap-2">
          <h1 className="text-2xl font-medium text-foreground">{title}</h1>
          {subtitle ? <p className="text-sm text-muted-foreground">{subtitle}</p> : null}
        </div>
        {hero ? <div>{hero}</div> : null}
        {sections.map((section) => (
          <Card key={section.key}>
            <CardHeader>
              <CardTitle>{section.title}</CardTitle>
            </CardHeader>
            <CardContent>{section.content}</CardContent>
          </Card>
        ))}
      </div>
      {sidebar ? <div className="grid gap-4">{sidebar}</div> : null}
    </div>
  );
}
