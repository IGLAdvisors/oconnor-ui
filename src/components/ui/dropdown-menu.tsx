"use client";

import {
  cloneElement,
  createContext,
  forwardRef,
  isValidElement,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type MouseEvent as ReactMouseEvent,
  type RefObject,
  type ReactElement,
  type ReactNode,
} from "react";
import { cn } from "../../lib/utils";

type DropdownMenuContextValue = {
  contentId: string;
  open: boolean;
  setOpen: (open: boolean) => void;
  rootRef: RefObject<HTMLDivElement | null>;
};

const DropdownMenuContext = createContext<DropdownMenuContextValue | null>(null);

function useDropdownMenuContext() {
  const context = useContext(DropdownMenuContext);
  if (!context) {
    throw new Error("DropdownMenu components must be used within <DropdownMenu />.");
  }
  return context;
}

function callAllHandlers<E>(...handlers: Array<((event: E) => void) | undefined>) {
  return (event: E) => {
    for (const handler of handlers) {
      handler?.(event);
    }
  };
}

export function DropdownMenu({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const contentId = useId();

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: globalThis.MouseEvent) => {
      if (!rootRef.current) return;
      if (!rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("mousedown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("mousedown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const value = useMemo(() => ({ contentId, open, setOpen, rootRef }), [contentId, open]);

  return (
    <DropdownMenuContext.Provider value={value}>
      <div ref={rootRef} className="relative inline-flex">
        {children}
      </div>
    </DropdownMenuContext.Provider>
  );
}

export type DropdownMenuTriggerProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  asChild?: boolean;
  children: ReactNode;
};

export const DropdownMenuTrigger = forwardRef<HTMLButtonElement, DropdownMenuTriggerProps>(
  ({ asChild = false, children, onClick, ...props }, ref) => {
    const { open, setOpen, contentId } = useDropdownMenuContext();

    const triggerProps = {
      "aria-controls": contentId,
      "aria-expanded": open,
      "aria-haspopup": "menu" as const,
      onClick: callAllHandlers(onClick, () => setOpen(!open)),
    };

    if (asChild && isValidElement(children)) {
      const child = children as ReactElement<{
        onClick?: (event: ReactMouseEvent<HTMLButtonElement>) => void;
        className?: string;
      }>;
      const forwardedProps = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return cloneElement(child, {
        ...forwardedProps,
        ...triggerProps,
        onClick: callAllHandlers(child.props.onClick, triggerProps.onClick),
      });
    }

    return (
      <button ref={ref} type="button" {...props} {...triggerProps}>
        {children}
      </button>
    );
  },
);
DropdownMenuTrigger.displayName = "DropdownMenuTrigger";

export type DropdownMenuContentProps = HTMLAttributes<HTMLDivElement> & {
  align?: "start" | "end";
};

export const DropdownMenuContent = forwardRef<HTMLDivElement, DropdownMenuContentProps>(
  ({ align = "end", className, children, ...props }, ref) => {
    const { open, contentId } = useDropdownMenuContext();
    if (!open) return null;

    return (
      <div
        ref={ref}
        id={contentId}
        role="menu"
        className={cn(
          "absolute top-[calc(100%+0.5rem)] z-50 min-w-[10rem] rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-1",
          align === "end" ? "right-0" : "left-0",
          className,
        )}
        {...props}
      >
        {children}
      </div>
    );
  },
);
DropdownMenuContent.displayName = "DropdownMenuContent";

export type DropdownMenuItemProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  inset?: boolean;
  onSelect?: () => void;
};

export const DropdownMenuItem = forwardRef<HTMLButtonElement, DropdownMenuItemProps>(
  ({ className, children, inset, onClick, onSelect, ...props }, ref) => {
    const { setOpen } = useDropdownMenuContext();

    return (
      <button
        ref={ref}
        type="button"
        role="menuitem"
        className={cn(
          "flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-left text-sm text-foreground transition hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent focus-visible:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-popover",
          inset ? "pl-8" : undefined,
          className,
        )}
        onClick={callAllHandlers(onClick, () => {
          onSelect?.();
          setOpen(false);
        })}
        {...props}
      >
        {children}
      </button>
    );
  },
);
DropdownMenuItem.displayName = "DropdownMenuItem";

export type DropdownMenuSeparatorProps = HTMLAttributes<HTMLDivElement>;

export const DropdownMenuSeparator = forwardRef<HTMLDivElement, DropdownMenuSeparatorProps>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("-mx-1 my-1 h-px bg-border", className)} {...props} />
  ),
);
DropdownMenuSeparator.displayName = "DropdownMenuSeparator";
