import type { ReactNode } from "react";

import { Label } from "./label";

export interface FormFieldProps {
  id?: string;
  label: string;
  description?: string;
  error?: string;
  children: ReactNode;
}

export function FormField({ id, label, description, error, children }: FormFieldProps) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{label}</Label>
      {description ? <p className="text-sm text-muted-foreground">{description}</p> : null}
      {children}
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
    </div>
  );
}
