"use client";
import * as React from "react";
import { createPortal } from "react-dom";
import { cn } from "../../lib/utils";

type DialogContextValue = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  contentRef: React.MutableRefObject<HTMLDivElement | null>;
  titleId: string | undefined;
  descriptionId: string | undefined;
  setTitleId: (id: string | undefined) => void;
  setDescriptionId: (id: string | undefined) => void;
};

const DialogContext = React.createContext<DialogContextValue | null>(null);

function useDialogContext(componentName: string) {
  const ctx = React.useContext(DialogContext);
  if (!ctx) {
    throw new Error(`${componentName} must be used within <Dialog>.`);
  }
  return ctx;
}

export interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}

const FOCUSABLE_SELECTOR =
  'a[href],button:not([disabled]),textarea:not([disabled]),input:not([disabled]),select:not([disabled]),[tabindex]:not([tabindex="-1"])';

type DialogActionElement = HTMLElement & {
  className?: string;
  onClick?: (event: React.MouseEvent<HTMLElement>) => void;
};

function getFocusable(container: HTMLElement) {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    (el) => !el.hasAttribute("disabled") && !el.getAttribute("aria-hidden"),
  );
}

export function Dialog({ open, onOpenChange, children }: DialogProps) {
  const contentRef = React.useRef<HTMLDivElement>(null);
  const [titleId, setTitleId] = React.useState<string | undefined>(undefined);
  const [descriptionId, setDescriptionId] = React.useState<string | undefined>(undefined);

  return (
    <DialogContext.Provider
      value={{
        open,
        onOpenChange,
        contentRef,
        titleId,
        descriptionId,
        setTitleId,
        setDescriptionId,
      }}
    >
      {children}
    </DialogContext.Provider>
  );
}

// ── DialogTrigger ──────────────────────────────────────────────────
export interface DialogTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
  children?: React.ReactNode;
}

export function DialogTrigger({ asChild, children, ...props }: DialogTriggerProps) {
  const { onOpenChange } = useDialogContext("DialogTrigger");

  if (asChild) {
    if (!React.isValidElement(children)) {
      throw new Error("DialogTrigger with asChild expects a single React element child.");
    }
    const child = children as React.ReactElement<DialogActionElement>;
    return React.cloneElement(child, {
      ...child.props,
      onClick: (e: React.MouseEvent<HTMLElement>) => {
        child.props?.onClick?.(e);
        if (!e?.defaultPrevented) onOpenChange(true);
      },
    });
  }

  return (
    <button
      type="button"
      className={cn(
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        props.className,
      )}
      {...props}
      onClick={(e) => {
        props.onClick?.(e);
        if (!e.defaultPrevented) onOpenChange(true);
      }}
    >
      {children}
    </button>
  );
}

// ── DialogOverlay (internal portal) ──────────────────────────────
function DialogOverlay({ children }: { children: React.ReactNode }) {
  const { open, onOpenChange, contentRef } = useDialogContext("DialogOverlay");
  const prevFocused = React.useRef<HTMLElement | null>(null);

  React.useEffect(() => {
    if (!open) return;
    prevFocused.current = (document.activeElement as HTMLElement | null) ?? null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const id = window.requestAnimationFrame(() => {
      const content = contentRef.current;
      if (!content) return;
      const focusables = getFocusable(content);
      const first = focusables[0];
      if (first) {
        first.focus();
      } else {
        content.focus();
      }
    });
    return () => {
      window.cancelAnimationFrame(id);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, contentRef]);

  React.useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        onOpenChange(false);
        return;
      }
      if (e.key !== "Tab") return;
      const content = contentRef.current;
      if (!content) return;
      const focusables = getFocusable(content);
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (!first || !last) return;
      const active = document.activeElement as HTMLElement | null;
      if (e.shiftKey) {
        if (active === first || active === content) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange, contentRef]);

  React.useEffect(() => {
    if (open) return;
    if (prevFocused.current) {
      prevFocused.current.focus();
      prevFocused.current = null;
    }
  }, [open]);

  if (!open) return null;
  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onOpenChange(false);
      }}
    >
      {children}
    </div>,
    document.body,
  );
}

// ── DialogContent ──────────────────────────────────────────────────
export interface DialogContentProps extends React.HTMLAttributes<HTMLDivElement> {}

export const DialogContent = React.forwardRef<HTMLDivElement, DialogContentProps>(
  ({ className, ...props }, forwardedRef) => {
    const { contentRef, titleId, descriptionId } = useDialogContext("DialogContent");
    return (
      <DialogOverlay>
        <div
          ref={(node) => {
            contentRef.current = node;
            if (typeof forwardedRef === "function") forwardedRef(node);
            else if (forwardedRef)
              (forwardedRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          aria-describedby={descriptionId}
          tabIndex={-1}
          className={cn(
            "relative w-full max-w-lg overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-lg",
            className,
          )}
          {...props}
        />
      </DialogOverlay>
    );
  },
);
DialogContent.displayName = "DialogContent";

export interface DialogHeaderProps extends React.HTMLAttributes<HTMLDivElement> {}

export function DialogHeader({ className, ...props }: DialogHeaderProps) {
  return <div className={cn("flex flex-col gap-1.5", className)} {...props} />;
}

export interface DialogFooterProps extends React.HTMLAttributes<HTMLDivElement> {}

export function DialogFooter({ className, ...props }: DialogFooterProps) {
  return <div className={cn("flex items-center justify-end gap-2", className)} {...props} />;
}

export interface DialogTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {}

export function DialogTitle({ className, ...props }: DialogTitleProps) {
  const { setTitleId } = useDialogContext("DialogTitle");
  const generatedId = React.useId();
  const id = props.id ?? generatedId;

  React.useEffect(() => {
    setTitleId(id);
    return () => setTitleId(undefined);
  }, [id, setTitleId]);

  return <h2 id={id} className={cn("text-lg font-semibold", className)} {...props} />;
}

export interface DialogDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {}

export function DialogDescription({ className, ...props }: DialogDescriptionProps) {
  const { setDescriptionId } = useDialogContext("DialogDescription");
  const generatedId = React.useId();
  const id = props.id ?? generatedId;

  React.useEffect(() => {
    setDescriptionId(id);
    return () => setDescriptionId(undefined);
  }, [id, setDescriptionId]);

  return <p id={id} className={cn("text-sm text-muted-foreground", className)} {...props} />;
}

export interface DialogCloseProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
  children?: React.ReactNode;
}

export function DialogClose({ asChild, children, ...props }: DialogCloseProps) {
  const { onOpenChange } = useDialogContext("DialogClose");

  if (asChild) {
    if (!React.isValidElement(children)) {
      throw new Error("DialogClose with asChild expects a single React element child.");
    }
    const child = children as React.ReactElement<DialogActionElement>;
    return React.cloneElement(child, {
      ...child.props,
      onClick: (e: React.MouseEvent<HTMLElement>) => {
        child.props?.onClick?.(e);
        if (!e?.defaultPrevented) onOpenChange(false);
      },
    });
  }

  return (
    <button
      type="button"
      className={cn(
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        props.className,
      )}
      {...props}
      onClick={(e) => {
        props.onClick?.(e);
        if (!e.defaultPrevented) onOpenChange(false);
      }}
    >
      {children}
    </button>
  );
}
