import type { HTMLAttributes, ReactNode } from "react";

import { cn } from "../../lib/utils";

export interface DividerProps extends HTMLAttributes<HTMLDivElement> {
  label?: ReactNode;
}

export function Divider({ className, label, ...props }: DividerProps) {
  return (
    <div
      className={cn("flex items-center gap-3 text-sm text-muted-foreground", className)}
      {...props}
    >
      <div className="h-px flex-1 bg-border" />
      {label ? <span className="shrink-0">{label}</span> : null}
      <div className="h-px flex-1 bg-border" />
    </div>
  );
}
