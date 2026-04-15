import type { HTMLAttributes, ReactNode } from "react";

import { cn } from "../../lib/utils";

export interface PageShellProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  maxWidthClassName?: string;
}

export function PageShell({
  children,
  className,
  maxWidthClassName = "w-full max-w-md",
  ...props
}: PageShellProps) {
  return (
    <div
      className={cn(
        "flex min-h-screen items-center justify-center bg-background px-4 py-12 text-foreground",
        className,
      )}
      {...props}
    >
      <div className={maxWidthClassName}>{children}</div>
    </div>
  );
}
