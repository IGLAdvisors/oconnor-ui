import type { ReactNode } from "react";

import { Badge } from "./components/ui/badge";
import { Button } from "./components/ui/button";
import { Card } from "./components/ui/card";
import { EmptyState, PageHeader, ViewTabs } from "./hud-components";
import {
  DashboardPage,
  KanbanBoard,
  RecordDetailContent,
  SplitListDetailPage,
  type ActivityItem,
  type AssociationGroup,
  type DashboardMetric,
  type DashboardSection,
  type DetailProperty,
  type RecordListColumn,
  type SplitListSection,
} from "./hud-screens";

export interface RecordDetailTab {
  key: string;
  label: string;
}

export interface RecordDetailShellProps {
  title: string;
  subtitle?: string;
  statusBadge?: string | null;
  mode?: "compact" | "full";
  tabs?: RecordDetailTab[];
  activeTabKey?: string;
  onTabChange?: (key: string) => void;
  properties: DetailProperty[];
  activities?: ActivityItem[];
  associations?: AssociationGroup[];
  actions?: ReactNode;
  footer?: ReactNode;
  children?: ReactNode;
}

export function RecordDetailShell(props: RecordDetailShellProps) {
  const mode = props.mode ?? "compact";
  const headerProps = {
    title: props.title,
    ...(props.subtitle ? { subtitle: props.subtitle } : {}),
    ...(props.actions ? { actions: props.actions } : {}),
  };
  const detailProps = {
    title: props.title,
    ...(props.subtitle ? { subtitle: props.subtitle } : {}),
    ...(props.statusBadge !== undefined ? { statusBadge: props.statusBadge } : {}),
    properties: props.properties,
    ...(props.activities ? { activities: props.activities } : {}),
    ...(props.associations ? { associations: props.associations } : {}),
    isExpanded: mode === "full",
  };

  return (
    <div
      style={{
        display: "grid",
        gap: 16,
        padding: mode === "full" ? 24 : 20,
      }}
    >
      <PageHeader {...headerProps} />
      {props.tabs?.length && props.activeTabKey && props.onTabChange ? (
        <ViewTabs
          tabs={props.tabs}
          activeTab={props.activeTabKey}
          onTabChange={props.onTabChange}
        />
      ) : null}
      <RecordDetailContent {...detailProps} />
      {props.children ? <div>{props.children}</div> : null}
      {props.footer ? <div>{props.footer}</div> : null}
    </div>
  );
}

export interface DashboardShellProps {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  hero?: ReactNode;
  metrics?: DashboardMetric[];
  sections: DashboardSection[];
}

export function DashboardShell(props: DashboardShellProps) {
  return <DashboardPage {...props} />;
}

export interface FormFieldDefinition {
  key: string;
  label: string;
  description?: string;
  input: ReactNode;
  error?: string;
}

export interface FormSectionDefinition {
  key: string;
  title: string;
  description?: string;
  fields: FormFieldDefinition[];
}

export interface FormShellProps {
  title: string;
  subtitle?: string;
  sections: FormSectionDefinition[];
  onSubmit?: () => void;
  validationSummary?: ReactNode;
  primaryActionLabel?: string;
  secondaryAction?: ReactNode;
  aside?: ReactNode;
}

export function FormShell(props: FormShellProps) {
  const headerProps = {
    title: props.title,
    ...(props.subtitle ? { subtitle: props.subtitle } : {}),
  };

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        props.onSubmit?.();
      }}
      style={{
        display: "grid",
        gridTemplateColumns: "220px minmax(0, 1fr)",
        gap: 20,
        padding: 20,
        minHeight: 0,
      }}
    >
      <aside
        style={{
          position: "sticky",
          top: 20,
          alignSelf: "start",
          display: "grid",
          gap: 8,
        }}
      >
        <Card style={{ padding: 14, display: "grid", gap: 6 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: "var(--muted-foreground)" }}>
            Sections
          </div>
          {props.sections.map((section, index) => (
            <a
              key={section.key}
              href={`#${section.key}`}
              style={{
                fontSize: 13,
                color: "var(--foreground)",
                textDecoration: "none",
              }}
            >
              {index + 1}. {section.title}
            </a>
          ))}
        </Card>
        {props.aside ? <div>{props.aside}</div> : null}
      </aside>

      <div style={{ display: "grid", gap: 16 }}>
        <PageHeader {...headerProps} />
        {props.validationSummary ? <div>{props.validationSummary}</div> : null}
        {props.sections.map((section) => (
          <Card key={section.key} style={{ padding: 16, display: "grid", gap: 14 }}>
            <div id={section.key} style={{ display: "grid", gap: 4 }}>
              <div style={{ fontSize: 16, fontWeight: 600 }}>{section.title}</div>
              {section.description ? (
                <div style={{ fontSize: 13, color: "var(--muted-foreground)" }}>
                  {section.description}
                </div>
              ) : null}
            </div>
            <div style={{ display: "grid", gap: 16 }}>
              {section.fields.map((field) => (
                <div key={field.key} style={{ display: "grid", gap: 6 }}>
                  <label
                    htmlFor={field.key}
                    style={{ fontSize: 13, fontWeight: 500, color: "var(--foreground)" }}
                  >
                    {field.label}
                  </label>
                  {field.description ? (
                    <div style={{ fontSize: 12, color: "var(--muted-foreground)" }}>
                      {field.description}
                    </div>
                  ) : null}
                  {field.input}
                  {field.error ? (
                    <div style={{ fontSize: 12, color: "var(--destructive)" }}>{field.error}</div>
                  ) : null}
                </div>
              ))}
            </div>
          </Card>
        ))}
        <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
          {props.secondaryAction}
          <Button type="submit" variant="primary">
            {props.primaryActionLabel ?? "Save"}
          </Button>
        </div>
      </div>
    </form>
  );
}

export interface KanbanBoardShellProps {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  columns: Array<{
    key: string;
    title: string;
    cards: Array<{
      id: string;
      title: string;
      priority?: string;
      dueDate?: string;
      tags?: string[];
    }>;
  }>;
  onCardClick?: (cardId: string) => void;
}

export function KanbanBoardShell(props: KanbanBoardShellProps) {
  const headerProps = {
    title: props.title,
    ...(props.subtitle ? { subtitle: props.subtitle } : {}),
    ...(props.actions ? { actions: props.actions } : {}),
  };
  const boardProps = {
    columns: props.columns,
    ...(props.onCardClick ? { onCardClick: props.onCardClick } : {}),
  };

  return (
    <div style={{ display: "grid", gap: 16 }}>
      <div style={{ padding: "20px 20px 0" }}>
        <PageHeader {...headerProps} />
      </div>
      <KanbanBoard {...boardProps} />
    </div>
  );
}

export interface SplitViewShellProps<T extends Record<string, unknown>> {
  title: string;
  subtitle?: string;
  viewTabs?: Array<{ key: string; label: string; isActive?: boolean }>;
  sections: Array<SplitListSection<T>>;
  columns: Array<RecordListColumn<T>>;
  selectedId?: string | null;
  onRowClick?: (record: T) => void;
  detailContent?: ReactNode;
  getRowId?: (record: T) => string;
}

export function SplitViewShell<T extends Record<string, unknown>>(props: SplitViewShellProps<T>) {
  return <SplitListDetailPage {...props} />;
}

export interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  type?: string;
  description?: string;
  significance?: "low" | "medium" | "high";
  linkedRefs?: string[];
}

export interface TimelinePageProps {
  title: string;
  subtitle?: string;
  events: TimelineEvent[];
  actions?: ReactNode;
  emptyTitle?: string;
  emptyDescription?: string;
}

export function TimelinePage(props: TimelinePageProps) {
  const headerProps = {
    title: props.title,
    ...(props.subtitle ? { subtitle: props.subtitle } : {}),
    ...(props.actions ? { actions: props.actions } : {}),
  };
  const groups = props.events.reduce<Record<string, TimelineEvent[]>>((acc, event) => {
    const key = event.date;
    acc[key] ??= [];
    acc[key].push(event);
    return acc;
  }, {});

  return (
    <div style={{ display: "grid", gap: 16, padding: 20 }}>
      <PageHeader {...headerProps} />
      {props.events.length === 0 ? (
        <EmptyState
          title={props.emptyTitle ?? "No activity yet"}
          description={props.emptyDescription ?? "Timeline events will appear here."}
        />
      ) : (
        <div style={{ display: "grid", gap: 16 }}>
          {Object.entries(groups).map(([date, events]) => (
            <Card key={date} style={{ padding: 16, display: "grid", gap: 12 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "var(--muted-foreground)" }}>
                {date}
              </div>
              <div style={{ display: "grid", gap: 10 }}>
                {events.map((event) => (
                  <div
                    key={event.id}
                    style={{
                      display: "grid",
                      gap: 4,
                      paddingLeft: 12,
                      borderLeft: "2px solid var(--border)",
                    }}
                  >
                    <div
                      style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}
                    >
                      <div style={{ fontSize: 14, fontWeight: 500 }}>{event.title}</div>
                      {event.type ? <Badge variant="outline">{event.type}</Badge> : null}
                      {event.significance ? (
                        <Badge
                          variant={
                            event.significance === "high"
                              ? "destructive"
                              : event.significance === "medium"
                                ? "warning"
                                : "muted"
                          }
                        >
                          {event.significance}
                        </Badge>
                      ) : null}
                    </div>
                    {event.description ? (
                      <div style={{ fontSize: 13, color: "var(--muted-foreground)" }}>
                        {event.description}
                      </div>
                    ) : null}
                    {event.linkedRefs?.length ? (
                      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                        {event.linkedRefs.map((ref) => (
                          <Badge key={ref} variant="muted">
                            {ref}
                          </Badge>
                        ))}
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
