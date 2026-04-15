import type { ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "../../lib/utils";
import { Button } from "./button";

export interface SocialLoginButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: ReactNode;
  provider: string;
}

export function SocialLoginButton({
  className,
  icon,
  provider,
  children,
  ...props
}: SocialLoginButtonProps) {
  return (
    <Button variant="outline" className={cn("w-full justify-center gap-2", className)} {...props}>
      {icon ? <span className="text-foreground">{icon}</span> : null}
      <span>{children ?? `Continue with ${provider}`}</span>
    </Button>
  );
}
