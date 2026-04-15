import type { ReactNode } from "react";

import { cn } from "../../lib/utils";

export interface LogoHeaderProps {
  logo?: ReactNode;
  title: string;
  subtitle?: string;
  className?: string;
}

export function LogoHeader({ logo, title, subtitle, className }: LogoHeaderProps) {
  return (
    <div className={cn("grid justify-items-center gap-3 text-center", className)}>
      {logo ? <div className="text-foreground">{logo}</div> : null}
      <div className="grid gap-1">
        <h1 className="text-2xl font-medium tracking-tight text-foreground">{title}</h1>
        {subtitle ? <p className="text-sm text-muted-foreground">{subtitle}</p> : null}
      </div>
    </div>
  );
}
