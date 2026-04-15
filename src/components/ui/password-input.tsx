"use client";

import { forwardRef, useState, type InputHTMLAttributes } from "react";

import { cn } from "../../lib/utils";
import { Button } from "./button";
import { Input } from "./input";

export interface PasswordInputProps extends InputHTMLAttributes<HTMLInputElement> {
  toggleLabelShow?: string;
  toggleLabelHide?: string;
}

export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  (
    { className, toggleLabelShow = "Show", toggleLabelHide = "Hide", type: _type, ...props },
    ref,
  ) => {
    const [visible, setVisible] = useState(false);

    return (
      <div className="relative">
        <Input
          ref={ref}
          type={visible ? "text" : "password"}
          className={cn("pr-16", className)}
          {...props}
        />
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="absolute right-1 top-1 h-8 px-2 text-xs"
          onClick={() => setVisible((current) => !current)}
        >
          {visible ? toggleLabelHide : toggleLabelShow}
        </Button>
      </div>
    );
  },
);

PasswordInput.displayName = "PasswordInput";
