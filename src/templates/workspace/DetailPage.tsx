import type { ReactNode } from "react";

import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";

export interface DetailPageProps {
  title: string;
  subtitle?: string;
  properties?: ReactNode;
  content?: ReactNode;
  associations?: ReactNode;
}

export function DetailPage({
  title,
  subtitle,
  properties,
  content,
  associations,
}: DetailPageProps) {
  return (
    <div className="grid gap-6">
      <div className="grid gap-2">
        <h1 className="text-2xl font-medium text-foreground">{title}</h1>
        {subtitle ? <p className="text-sm text-muted-foreground">{subtitle}</p> : null}
      </div>
      <div className="grid gap-6 xl:grid-cols-[240px_minmax(0,1fr)_280px]">
        <Card>
          <CardHeader>
            <CardTitle>Properties</CardTitle>
          </CardHeader>
          <CardContent>{properties}</CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Content</CardTitle>
          </CardHeader>
          <CardContent>{content}</CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Associations</CardTitle>
          </CardHeader>
          <CardContent>{associations}</CardContent>
        </Card>
      </div>
    </div>
  );
}
