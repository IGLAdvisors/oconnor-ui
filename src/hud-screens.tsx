import type { CSSProperties, ReactNode } from "react";
import { Fragment, useEffect, useRef } from "react";
import { Badge } from "./components/ui/badge";
import { Button } from "./components/ui/button";
import { Card } from "./components/ui/card";
import { Input } from "./components/ui/input";
import { EmptyState } from "./hud-components";

export type CellRenderer =
  | "text"
  | "status-pill"
  | "priority-pill"
  | "date-relative"
  | "date-absolute"
  | "currency"
  | "number"
  | "boolean"
  | "relation-chip"
  | "system-chip"
  | "url"
  | "email"
  | "phone"
  | "initials-avatar"
  | "logo-avatar";

export interface RecordListColumn<T> {
  key: string;
  label: string;
  width?: number | string;
  sortable?: boolean;
  renderer?: CellRenderer;
  value?: (record: T) => unknown;
}

export interface QuickFilter {
  key: string;
  label: string;
  count?: number;
}

export interface DetailProperty {
  id: string;
  label: string;
  value: unknown;
  renderer?: CellRenderer;
}

export interface ActivityItem {
  id: string;
  actor?: string;
  action: string;
  timeLabel?: string;
  description?: string;
}

export interface AssociationGroup {
  id: string;
  title: string;
  count?: number;
  items: Array<{
    id: string;
    title: string;
    subtitle?: string;
    meta?: string;
  }>;
}

export interface DashboardMetric {
  key: string;
  label: string;
  value: string | number;
  trend?: {
    direction: "up" | "down" | "flat";
    label: string;
  };
}

export interface DashboardSection {
  key: string;
  title: string;
  subtitle?: string;
  action?: ReactNode;
  content: ReactNode;
  span?: 1 | 2 | 3;
}

export interface SplitListSection<T> {
  key: string;
  title: string;
  records: T[];
  addLabel?: string;
  isCollapsed?: boolean;
}

export interface InboxItem {
  id: string;
  title: string;
  description?: string;
  timeLabel?: string;
  sourceLabel?: string;
  categoryLabel?: string;
  icon?: ReactNode;
  unread?: boolean;
  accentColor?: string;
  chips?: Array<{
    key: string;
    renderer: CellRenderer;
    value: unknown;
  }>;
}

export interface InboxSection {
  key: string;
  label: string;
  items: InboxItem[];
}

export interface InboxPageTab {
  key: string;
  label: string;
  isActive: boolean;
  onClick: () => void;
}

export interface InboxToolbarAction {
  key: string;
  label: string;
  icon?: ReactNode;
  onClick: () => void;
}

export function renderCell(renderer: CellRenderer | undefined, value: unknown): ReactNode {
  switch (renderer) {
    case "status-pill":
      return <Badge variant="info">{String(value ?? "—").replace(/_/g, " ")}</Badge>;
    case "priority-pill": {
      const normalized = String(value ?? "").toLowerCase();
      const variant =
        normalized === "critical" || normalized === "high"
          ? "destructive"
          : normalized === "medium"
            ? "warning"
            : normalized === "low"
              ? "muted"
              : "outline";
      return <Badge variant={variant}>{String(value ?? "—").replace(/_/g, " ")}</Badge>;
    }
    case "date-relative":
      return formatRelativeDate(value);
    case "date-absolute":
      return formatAbsoluteDate(value);
    case "currency":
      return typeof value === "number"
        ? new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
            maximumFractionDigits: 0,
          }).format(value)
        : String(value ?? "—");
    case "number":
      return typeof value === "number" ? value.toLocaleString() : String(value ?? "0");
    case "boolean":
      return value ? "Yes" : "No";
    case "url": {
      const href = typeof value === "string" ? value : "";
      return href ? (
        <a href={href} target="_blank" rel="noreferrer" style={{ color: "var(--primary)" }}>
          {href}
        </a>
      ) : (
        "—"
      );
    }
    case "email": {
      const email = typeof value === "string" ? value : "";
      return email ? (
        <a href={`mailto:${email}`} style={{ color: "var(--primary)" }}>
          {email}
        </a>
      ) : (
        "—"
      );
    }
    case "phone": {
      const phone = typeof value === "string" ? value : "";
      return phone ? (
        <a href={`tel:${phone}`} style={{ color: "var(--primary)" }}>
          {phone}
        </a>
      ) : (
        "—"
      );
    }
    case "initials-avatar":
    case "logo-avatar": {
      const label =
        typeof value === "string"
          ? value
          : value && typeof value === "object" && "label" in value
            ? String((value as { label?: unknown }).label ?? "")
            : "";
      const initials =
        typeof value === "string"
          ? value
              .split(/\s+/)
              .filter(Boolean)
              .slice(0, 2)
              .map((part) => part[0]?.toUpperCase() ?? "")
              .join("")
          : value && typeof value === "object" && "initials" in value
            ? String((value as { initials?: unknown }).initials ?? "")
            : "";
      return (
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 999,
              background: "var(--accent)",
              color: "var(--accent-foreground)",
              display: "grid",
              placeItems: "center",
              fontSize: 12,
              fontWeight: 600,
            }}
          >
            {initials || "•"}
          </div>
          <span>{label || "—"}</span>
        </div>
      );
    }
    case "relation-chip":
      return (
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {Array.isArray(value) && value.length > 0
            ? value.map((item, index) => (
                <Badge key={`${String(item)}-${index}`} variant="outline">
                  {String(item)}
                </Badge>
              ))
            : "—"}
        </div>
      );
    case "system-chip":
      return <Badge variant="muted">{String(value ?? "—")}</Badge>;
    case "text":
    default:
      return value == null || value === "" ? "—" : String(value);
  }
}

export function RecordListPage<T extends Record<string, unknown>>(props: {
  title: string;
  subtitle?: string;
  records: T[];
  columns: Array<RecordListColumn<T>>;
  isLoading?: boolean;
  error?: string | null;
  quickFilters?: QuickFilter[];
  activeQuickFilterKey?: string;
  searchQuery?: string;
  selectedRowId?: string | null;
  sortKey?: string;
  sortDirection?: "asc" | "desc";
  onRowClick?: (record: T) => void;
  onSearch?: (query: string) => void;
  onQuickFilterChange?: (key: string) => void;
  onSortChange?: (key: string) => void;
  actions?: Array<{ key: string; label: string; onClick: () => void }>;
  getRowId?: (record: T) => string;
  emptyTitle?: string;
  emptyDescription?: string;
}) {
  const getRowId = props.getRowId ?? ((record: T) => String(record.id ?? ""));
  return (
    <section style={{ flex: 1, minWidth: 0, display: "grid", gap: 16, padding: 20 }}>
      <header
        style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}
      >
        <div>
          <h1
            style={{
              margin: 0,
              fontSize: 20,
              fontWeight: 500,
              color: "var(--screen-text)",
            }}
          >
            {props.title}
          </h1>
          {props.subtitle ? (
            <p
              style={{
                margin: "6px 0 0",
                fontSize: 14,
                color: "var(--screen-text-secondary)",
              }}
            >
              {props.subtitle}
            </p>
          ) : null}
        </div>
        {props.actions?.length ? (
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {props.actions.map((action) => (
              <Button key={action.key} variant="secondary" onClick={action.onClick}>
                {action.label}
              </Button>
            ))}
          </div>
        ) : null}
      </header>

      <div style={{ display: "grid", gap: 12 }}>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
          {props.onSearch ? (
            <Input
              value={props.searchQuery ?? ""}
              onChange={(event) => props.onSearch?.(event.target.value)}
              placeholder="Search…"
              style={{ maxWidth: 320 }}
            />
          ) : null}
          {props.quickFilters?.map((filter) => (
            <Button
              key={filter.key}
              variant={filter.key === props.activeQuickFilterKey ? "secondary" : "ghost"}
              size="sm"
              onClick={() => props.onQuickFilterChange?.(filter.key)}
            >
              {filter.label}
              {typeof filter.count === "number" ? ` (${filter.count})` : ""}
            </Button>
          ))}
        </div>

        <Card style={{ overflow: "hidden" }}>
          {props.isLoading ? (
            <div
              style={{
                padding: 20,
                color: "var(--screen-text-secondary)",
              }}
            >
              Loading…
            </div>
          ) : props.error ? (
            <EmptyState title="Unable to load records" description={props.error} />
          ) : props.records.length === 0 ? (
            <EmptyState
              title={props.emptyTitle ?? "No records"}
              description={props.emptyDescription ?? "There is nothing to show yet."}
            />
          ) : (
            <div style={{ overflow: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr>
                    {props.columns.map((column) => (
                      <th
                        key={column.key}
                        style={{
                          width: column.width,
                          textAlign: "left",
                          padding: "10px 14px",
                          fontSize: 14,
                          fontWeight: 500,
                          color: "var(--screen-text-secondary)",
                          borderBottom: "1px solid var(--screen-border)",
                          cursor: column.sortable ? "pointer" : "default",
                        }}
                        onClick={() => column.sortable && props.onSortChange?.(column.key)}
                      >
                        {column.label}
                        {props.sortKey === column.key
                          ? props.sortDirection === "asc"
                            ? " ↑"
                            : " ↓"
                          : null}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {props.records.map((record) => {
                    const rowId = getRowId(record);
                    const selected = rowId === props.selectedRowId;
                    return (
                      <tr
                        key={rowId}
                        onClick={() => props.onRowClick?.(record)}
                        style={{
                          background: selected ? "var(--screen-canvas-muted)" : "transparent",
                          cursor: props.onRowClick ? "pointer" : "default",
                        }}
                      >
                        {props.columns.map((column) => {
                          const value = column.value ? column.value(record) : record[column.key];
                          return (
                            <td
                              key={column.key}
                              style={{
                                padding: "12px 14px",
                                verticalAlign: "top",
                                fontSize: 14,
                                color: "var(--screen-text)",
                                borderBottom: "1px solid var(--screen-border)",
                              }}
                            >
                              {renderCell(column.renderer, value)}
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>
    </section>
  );
}

export function RightPanel(props: {
  isOpen: boolean;
  isExpanded?: boolean;
  overlay?: boolean;
  closeOnOutsideClick?: boolean;
  onClose: () => void;
  onToggleExpand?: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  children?: ReactNode;
}) {
  const panelRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!props.isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        props.onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [props.isOpen, props.onClose]);

  useEffect(() => {
    if (!props.isOpen || !props.closeOnOutsideClick) {
      return;
    }

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) {
        return;
      }
      if (panelRef.current?.contains(target)) {
        return;
      }
      props.onClose();
    };

    window.addEventListener("mousedown", handlePointerDown);
    return () => window.removeEventListener("mousedown", handlePointerDown);
  }, [props.closeOnOutsideClick, props.isOpen, props.onClose]);

  if (!props.isOpen) return null;
  return (
    <aside
      ref={panelRef}
      style={{
        position: props.overlay === false ? "relative" : "absolute",
        top: props.overlay === false ? undefined : 0,
        right: props.overlay === false ? undefined : 0,
        bottom: props.overlay === false ? undefined : 0,
        width: props.isExpanded ? 680 : 340,
        maxWidth: "50vw",
        minWidth: 340,
        borderLeft: "1px solid var(--screen-border)",
        background: "var(--panel)",
        display: "grid",
        gridTemplateRows: "auto 1fr",
        overflow: "hidden",
        zIndex: props.overlay === false ? undefined : 20,
        boxShadow: "none",
      }}
    >
      <div
        style={{
          display: "flex",
          gap: 8,
          justifyContent: "space-between",
          alignItems: "center",
          padding: 12,
          borderBottom: "1px solid var(--screen-border)",
        }}
      >
        <div style={{ display: "flex", gap: 8 }}>
          {props.onPrev ? (
            <Button variant="ghost" size="sm" onClick={props.onPrev}>
              Prev
            </Button>
          ) : null}
          {props.onNext ? (
            <Button variant="ghost" size="sm" onClick={props.onNext}>
              Next
            </Button>
          ) : null}
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {props.onToggleExpand ? (
            <Button variant="ghost" size="sm" onClick={props.onToggleExpand}>
              {props.isExpanded ? "Collapse" : "Expand"}
            </Button>
          ) : null}
          <Button variant="ghost" size="sm" onClick={props.onClose}>
            Close
          </Button>
        </div>
      </div>
      <div style={{ minHeight: 0, overflow: "auto" }}>{props.children}</div>
    </aside>
  );
}

export function RecordDetailContent(props: {
  title: string;
  subtitle?: string;
  statusBadge?: string | null;
  properties: DetailProperty[];
  activities?: ActivityItem[];
  associations?: AssociationGroup[];
  isExpanded?: boolean;
}) {
  return (
    <div style={{ display: "grid", gap: 16, padding: 20 }}>
      <div>
        <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
          <h2 style={{ margin: 0, fontSize: props.isExpanded ? 28 : 22, fontWeight: 500 }}>
            {props.title}
          </h2>
          {props.statusBadge ? (
            <Badge variant="info">{props.statusBadge.replace(/_/g, " ")}</Badge>
          ) : null}
        </div>
        {props.subtitle ? (
          <div
            style={{
              marginTop: 6,
              fontSize: 13,
              color: "var(--screen-text-secondary)",
            }}
          >
            {props.subtitle}
          </div>
        ) : null}
      </div>

      <Card style={{ padding: 16, display: "grid", gap: 10 }}>
        <div style={{ fontSize: 14, fontWeight: 600 }}>Properties</div>
        <div style={{ display: "grid", gap: 10 }}>
          {props.properties.map((property) => (
            <div
              key={property.id}
              style={{ display: "flex", justifyContent: "space-between", gap: 12 }}
            >
              <span
                style={{
                  color: "var(--screen-text-secondary)",
                  fontSize: 13,
                }}
              >
                {property.label}
              </span>
              <span
                style={{
                  color: "var(--screen-text)",
                  fontSize: 13,
                  textAlign: "right",
                }}
              >
                {renderCell(property.renderer, property.value)}
              </span>
            </div>
          ))}
        </div>
      </Card>

      {props.activities && props.activities.length > 0 ? (
        <Card style={{ padding: 16, display: "grid", gap: 12 }}>
          <div style={{ fontSize: 14, fontWeight: 600 }}>Activity</div>
          {props.activities.map((activity) => (
            <div key={activity.id} style={{ display: "grid", gap: 4 }}>
              <div style={{ fontSize: 13, fontWeight: 500 }}>
                {[activity.actor, activity.action].filter(Boolean).join(" · ")}
              </div>
              {activity.description ? (
                <div
                  style={{
                    fontSize: 12,
                    color: "var(--screen-text-secondary)",
                  }}
                >
                  {activity.description}
                </div>
              ) : null}
              {activity.timeLabel ? (
                <div
                  style={{
                    fontSize: 11,
                    color: "var(--screen-text-secondary)",
                  }}
                >
                  {activity.timeLabel}
                </div>
              ) : null}
            </div>
          ))}
        </Card>
      ) : null}

      {props.associations && props.associations.length > 0 ? (
        <Card style={{ padding: 16, display: "grid", gap: 12 }}>
          <div style={{ fontSize: 14, fontWeight: 600 }}>Related</div>
          {props.associations.map((group) => (
            <Fragment key={group.id}>
              <div style={{ fontSize: 13, fontWeight: 600 }}>
                {group.title}
                {typeof group.count === "number" ? ` (${group.count})` : ""}
              </div>
              <div style={{ display: "grid", gap: 8 }}>
                {group.items.map((item) => (
                  <div key={item.id} style={{ paddingLeft: 4 }}>
                    <div style={{ fontSize: 13 }}>{item.title}</div>
                    {item.subtitle || item.meta ? (
                      <div
                        style={{
                          fontSize: 12,
                          color: "var(--screen-text-secondary)",
                        }}
                      >
                        {[item.subtitle, item.meta].filter(Boolean).join(" · ")}
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
            </Fragment>
          ))}
        </Card>
      ) : null}
    </div>
  );
}

export function DashboardPage(props: {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  hero?: ReactNode;
  metrics?: DashboardMetric[];
  sections: DashboardSection[];
}) {
  return (
    <div style={{ display: "grid", gap: 16, padding: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 20, fontWeight: 500 }}>{props.title}</h1>
          {props.subtitle ? (
            <div
              style={{
                marginTop: 6,
                fontSize: 14,
                color: "var(--screen-text-secondary)",
              }}
            >
              {props.subtitle}
            </div>
          ) : null}
        </div>
        {props.actions ? (
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>{props.actions}</div>
        ) : null}
      </div>

      {props.hero ? <div>{props.hero}</div> : null}

      {props.metrics && props.metrics.length > 0 ? (
        <div
          style={{
            display: "grid",
            gap: 12,
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          }}
        >
          {props.metrics.map((metric) => (
            <Card key={metric.key} style={{ padding: 16, display: "grid", gap: 6 }}>
              <div
                style={{
                  fontSize: 12,
                  color: "var(--screen-text-secondary)",
                }}
              >
                {metric.label}
              </div>
              <div style={{ fontSize: 26, fontWeight: 600 }}>{metric.value}</div>
              {metric.trend ? (
                <div
                  style={{
                    fontSize: 12,
                    color: "var(--screen-text-secondary)",
                  }}
                >
                  {metric.trend.direction === "up"
                    ? "↑"
                    : metric.trend.direction === "down"
                      ? "↓"
                      : "•"}{" "}
                  {metric.trend.label}
                </div>
              ) : null}
            </Card>
          ))}
        </div>
      ) : null}

      <div style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}>
        {props.sections.map((section) => (
          <Card
            key={section.key}
            style={{
              padding: 16,
              display: "grid",
              gap: 12,
              gridColumn: section.span ? `span ${section.span}` : undefined,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: 8,
                alignItems: "start",
              }}
            >
              <div>
                <div style={{ fontSize: 16, fontWeight: 600 }}>{section.title}</div>
                {section.subtitle ? (
                  <div
                    style={{
                      marginTop: 4,
                      fontSize: 13,
                      color: "var(--screen-text-secondary)",
                    }}
                  >
                    {section.subtitle}
                  </div>
                ) : null}
              </div>
              {section.action}
            </div>
            {section.content}
          </Card>
        ))}
      </div>
    </div>
  );
}

export function SplitListDetailPage<T extends Record<string, unknown>>(props: {
  title: string;
  subtitle?: string;
  viewTabs?: Array<{ key: string; label: string; isActive?: boolean }>;
  sections: Array<SplitListSection<T>>;
  columns: Array<RecordListColumn<T>>;
  selectedId?: string | null;
  onRowClick?: (record: T) => void;
  detailContent?: ReactNode;
  getRowId?: (record: T) => string;
}) {
  const getRowId = props.getRowId ?? ((record: T) => String(record.id ?? ""));
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr) 340px",
        minHeight: 0,
        flex: 1,
      }}
    >
      <section style={{ minWidth: 0, overflow: "auto", padding: 20, display: "grid", gap: 16 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 20, fontWeight: 500 }}>{props.title}</h1>
          {props.subtitle ? (
            <div
              style={{
                marginTop: 6,
                fontSize: 14,
                color: "var(--screen-text-secondary)",
              }}
            >
              {props.subtitle}
            </div>
          ) : null}
        </div>
        {props.viewTabs?.length ? (
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {props.viewTabs.map((tab) => (
              <Badge key={tab.key} variant={tab.isActive ? "info" : "outline"}>
                {tab.label}
              </Badge>
            ))}
          </div>
        ) : null}
        {props.sections.map((section) => (
          <Card key={section.key} style={{ padding: 0, overflow: "hidden" }}>
            <div
              style={{
                padding: "12px 16px",
                borderBottom: "1px solid var(--screen-border)",
              }}
            >
              <div style={{ fontSize: 16, fontWeight: 600 }}>{section.title}</div>
            </div>
            <div style={{ display: "grid" }}>
              {section.records.map((record) => {
                const rowId = getRowId(record);
                const selected = rowId === props.selectedId;
                const titleColumn = props.columns[0];
                const titleValue = titleColumn?.value
                  ? titleColumn.value(record)
                  : record[titleColumn?.key ?? "title"];
                return (
                  <button
                    key={rowId}
                    type="button"
                    onClick={() => props.onRowClick?.(record)}
                    style={{
                      display: "grid",
                      gap: 4,
                      padding: "12px 16px",
                      border: "none",
                      borderBottom: "1px solid var(--screen-border)",
                      background: selected ? "var(--screen-canvas-muted)" : "transparent",
                      textAlign: "left",
                      cursor: "pointer",
                    }}
                  >
                    <div style={{ fontSize: 14, fontWeight: 500 }}>
                      {String(titleValue ?? "Untitled")}
                    </div>
                    <div
                      style={{
                        display: "flex",
                        gap: 8,
                        flexWrap: "wrap",
                        color: "var(--screen-text-secondary)",
                        fontSize: 12,
                      }}
                    >
                      {props.columns.slice(1).map((column) => {
                        const value = column.value ? column.value(record) : record[column.key];
                        return (
                          <span key={column.key}>
                            {column.label}: {renderCell(column.renderer, value)}
                          </span>
                        );
                      })}
                    </div>
                  </button>
                );
              })}
            </div>
          </Card>
        ))}
      </section>
      <aside
        style={{
          borderLeft: "1px solid var(--screen-border)",
          minWidth: 0,
          overflow: "auto",
        }}
      >
        {props.detailContent ?? (
          <EmptyState
            title="No record selected"
            description="Select a row to inspect its details."
          />
        )}
      </aside>
    </div>
  );
}

export function KanbanBoard(props: {
  title?: string;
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
}) {
  return (
    <div style={{ display: "grid", gap: 16, padding: 20 }}>
      {props.title ? (
        <h1 style={{ margin: 0, fontSize: 20, fontWeight: 500 }}>{props.title}</h1>
      ) : null}
      <div
        style={{
          display: "grid",
          gap: 12,
          gridTemplateColumns: `repeat(${props.columns.length}, minmax(220px, 1fr))`,
          alignItems: "start",
        }}
      >
        {props.columns.map((column) => (
          <Card key={column.key} style={{ padding: 12, display: "grid", gap: 10 }}>
            <div style={{ fontSize: 14, fontWeight: 600 }}>{column.title}</div>
            <div style={{ display: "grid", gap: 8 }}>
              {column.cards.map((card) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => props.onCardClick?.(card.id)}
                  style={{
                    border: "1px solid var(--screen-border)",
                    borderRadius: 10,
                    padding: 12,
                    background: "var(--screen-canvas-muted)",
                    textAlign: "left",
                    display: "grid",
                    gap: 8,
                    cursor: "pointer",
                  }}
                >
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{card.title}</div>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {card.priority ? <Badge variant="warning">{card.priority}</Badge> : null}
                    {card.dueDate ? (
                      <Badge variant="outline">{formatRelativeDate(card.dueDate)}</Badge>
                    ) : null}
                    {card.tags?.map((tag) => (
                      <Badge key={tag} variant="muted">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </button>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function formatAbsoluteDate(value: unknown) {
  if (!value) return "—";
  const date = new Date(String(value));
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleDateString();
}

function formatRelativeDate(value: unknown) {
  if (!value) return "—";
  const date = new Date(String(value));
  if (Number.isNaN(date.getTime())) return String(value);
  const diffDays = Math.round((date.getTime() - Date.now()) / 86_400_000);
  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Tomorrow";
  if (diffDays === -1) return "Yesterday";
  if (diffDays > 1) return `In ${diffDays}d`;
  return `${Math.abs(diffDays)}d ago`;
}
