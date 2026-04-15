import type { ReactNode } from "react";

import { Card, CardContent } from "../../components/ui/card";
import { EmptyState, PageHeader, ViewTabs } from "../../hud-components";

export interface ListPageProps {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  tabs?: Array<{ key: string; label: string }>;
  activeTab?: string;
  onTabChange?: (key: string) => void;
  filters?: ReactNode;
  children?: ReactNode;
  emptyTitle?: string;
  emptyDescription?: string;
}

export function ListPage({
  title,
  subtitle,
  actions,
  tabs,
  activeTab,
  onTabChange,
  filters,
  children,
  emptyTitle = "No records",
  emptyDescription = "This view does not have any records yet.",
}: ListPageProps) {
  const headerProps = {
    title,
    ...(subtitle ? { subtitle } : {}),
    ...(actions ? { actions } : {}),
  };

  return (
    <div className="grid gap-4">
      <PageHeader {...headerProps} />
      {tabs && activeTab && onTabChange ? (
        <ViewTabs tabs={tabs} activeTab={activeTab} onTabChange={onTabChange} />
      ) : null}
      {filters ? <div>{filters}</div> : null}
      <Card>
        <CardContent className="pt-6">
          {children ?? <EmptyState title={emptyTitle} description={emptyDescription} />}
        </CardContent>
      </Card>
    </div>
  );
}
