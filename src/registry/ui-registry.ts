/**
 * UI_REGISTRY — AI-safe whitelist of available UI primitives.
 * Maps stable keys to import paths and descriptions.
 */
export const UI_REGISTRY = {
  "ui/button": {
    importPath: "@hud/ui/components/ui/button",
    description:
      "Primary button with variant (default, outline, ghost) and size (default, sm, icon, lg) props.",
  },
  "ui/input": {
    importPath: "@hud/ui/components/ui/input",
    description: "Text input with focus ring and border styling. Supports forwardRef.",
  },
  "ui/dropdown-menu": {
    importPath: "@hud/ui/components/ui/dropdown-menu",
    description:
      "Context-based dropdown menu with trigger, content, item, and separator sub-components.",
  },
} as const;

export type UIRegistryKey = keyof typeof UI_REGISTRY;
