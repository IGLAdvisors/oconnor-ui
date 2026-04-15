import type { CSSProperties, ReactNode } from "react";
import { Badge } from "./components/ui/badge";
import { Button } from "./components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "./components/ui/tabs";

export function EmptyState(props: { title: string; description: string; action?: ReactNode }) {
  return (
    <div
      style={{
        display: "grid",
        gap: 10,
        justifyItems: "start",
        padding: 20,
      }}
    >
      <div style={{ fontSize: 16, fontWeight: 600, color: "var(--text-strong)" }}>
        {props.title}
      </div>
      <div
        style={{
          maxWidth: 720,
          fontSize: 14,
          lineHeight: 1.6,
          color: "var(--muted-foreground)",
        }}
      >
        {props.description}
      </div>
      {props.action ? <div style={{ marginTop: 4 }}>{props.action}</div> : null}
    </div>
  );
}

export function PageHeader(props: { title: string; subtitle?: string; actions?: ReactNode }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: 16,
        flexWrap: "wrap",
      }}
    >
      <div>
        <h1
          style={{
            margin: 0,
            fontSize: 20,
            fontWeight: 500,
            lineHeight: 1.2,
            color: "var(--text-strong)",
          }}
        >
          {props.title}
        </h1>
        {props.subtitle ? (
          <p
            style={{
              margin: "6px 0 0",
              maxWidth: 880,
              fontSize: 14,
              lineHeight: 1.6,
              color: "var(--muted-foreground)",
            }}
          >
            {props.subtitle}
          </p>
        ) : null}
      </div>
      {props.actions ? (
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>{props.actions}</div>
      ) : null}
    </div>
  );
}

export function Pill(props: {
  children: ReactNode;
  sentiment?: "calm" | "healthy" | "caution" | "risk" | "elevated" | "alarm" | "neutral";
  style?: CSSProperties;
}) {
  const variantMap = {
    calm: "muted",
    healthy: "success",
    caution: "warning",
    risk: "destructive",
    elevated: "info",
    alarm: "destructive",
    neutral: "outline",
  } as const;

  return (
    <Badge variant={variantMap[props.sentiment ?? "neutral"]} style={props.style}>
      {props.children}
    </Badge>
  );
}

export function ViewTabs(props: {
  tabs: Array<{ key: string; label: string }>;
  activeTab: string;
  onTabChange: (key: string) => void;
}) {
  return (
    <Tabs value={props.activeTab} onValueChange={props.onTabChange}>
      <TabsList
        style={{
          height: 28,
          padding: 2,
          borderRadius: 999,
          background: "transparent",
          border: "0.5px solid var(--border)",
        }}
      >
        {props.tabs.map((tab) => (
          <TabsTrigger
            key={tab.key}
            value={tab.key}
            style={{
              minHeight: 22,
              borderRadius: 999,
              fontSize: 12,
              padding: "0 10px",
            }}
          >
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}

export function ToolbarButton(props: { children: ReactNode; onClick?: () => void }) {
  return (
    <Button variant="ghost" size="sm" onClick={props.onClick}>
      {props.children}
    </Button>
  );
}
