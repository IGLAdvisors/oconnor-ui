import type { CSSProperties } from "react";

import type { OConnorTheme, ThemeTokens } from "./types";

export type ThemeMode = "light" | "dark" | "system";

const TOKEN_VARIABLE_MAP = {
  background: "--background",
  foreground: "--foreground",
  card: "--card",
  cardForeground: "--card-foreground",
  popover: "--popover",
  popoverForeground: "--popover-foreground",
  primary: "--primary",
  primaryForeground: "--primary-foreground",
  secondary: "--secondary",
  secondaryForeground: "--secondary-foreground",
  muted: "--muted",
  mutedForeground: "--muted-foreground",
  accent: "--accent",
  accentForeground: "--accent-foreground",
  destructive: "--destructive",
  border: "--border",
  input: "--input",
  ring: "--ring",
  chart1: "--chart-1",
  chart2: "--chart-2",
  chart3: "--chart-3",
  chart4: "--chart-4",
  chart5: "--chart-5",
  sidebar: "--sidebar",
  sidebarForeground: "--sidebar-foreground",
  sidebarPrimary: "--sidebar-primary",
  sidebarPrimaryForeground: "--sidebar-primary-foreground",
  sidebarAccent: "--sidebar-accent",
  sidebarAccentForeground: "--sidebar-accent-foreground",
  sidebarBorder: "--sidebar-border",
  sidebarRing: "--sidebar-ring",
  radius: "--radius",
  success: "--success",
  successForeground: "--success-foreground",
  warning: "--warning",
  warningForeground: "--warning-foreground",
  info: "--info",
  infoForeground: "--info-foreground",
  fontSans: "--font-sans",
  fontMono: "--font-mono",
  shadowSm: "--shadow-sm",
  shadowMd: "--shadow-md",
  shadowLg: "--shadow-lg",
  scrollbarThumb: "--scrollbar-thumb",
  scrollbarThumbHover: "--scrollbar-thumb-hover",
  transitionFast: "--transition-fast",
  transitionNormal: "--transition-normal",
  transitionSlow: "--transition-slow",
  transitionEase: "--transition-ease",
} satisfies Record<Exclude<keyof ThemeTokens, "category">, string>;

function getResolvedMode(mode: ThemeMode): "light" | "dark" {
  if (mode !== "system") return mode;
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return "light";
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function getCompatibilityVariables(tokens: ThemeTokens, mode: "light" | "dark") {
  const borderStrong = mode === "dark" ? "#4f5052" : "#c4c6c8";
  const hover = tokens.accent;
  const elevated = tokens.card;
  const panelStrong = mode === "dark" ? "#2a2c2e" : "#e8e9ea";
  const shellSelected = tokens.sidebarAccent;
  const shellSearch = mode === "dark" ? "#404244" : "#ffffff";

  return {
    "--destructive-foreground": tokens.primaryForeground,
    "--bg": tokens.background,
    "--bg-accent": tokens.secondary,
    "--bg-content": tokens.background,
    "--bg-elevated": elevated,
    "--bg-hover": hover,
    "--bg-muted": tokens.muted,
    "--panel": tokens.card,
    "--panel-strong": panelStrong,
    "--text": tokens.foreground,
    "--text-strong": tokens.foreground,
    "--text-soft": tokens.mutedForeground,
    "--screen-text": tokens.foreground,
    "--screen-text-secondary": tokens.mutedForeground,
    "--screen-border": tokens.border,
    "--screen-canvas": tokens.background,
    "--screen-canvas-muted": tokens.card,
    "--border-strong": borderStrong,
    "--shell-bg": tokens.sidebar,
    "--shell-border": tokens.sidebarBorder,
    "--shell-text": tokens.sidebarForeground,
    "--shell-muted": tokens.mutedForeground,
    "--shell-selected": shellSelected,
    "--shell-hover": shellSelected,
    "--shell-search-bg": shellSearch,
    "--shell-primary": tokens.primary,
    "--shell-create": tokens.warning,
    "--shell-danger": tokens.destructive,
    "--shell-danger-text": tokens.primaryForeground,
    "--color-border-tertiary": tokens.border,
    "--input-background": tokens.card,
    "--input-focus-border": tokens.ring,
    "--placeholder-background": hover,
    "--accent-subtle": hover,
    "--accent-hover": tokens.primary,
    "--accent-2": tokens.chart4,
    "--accent-2-subtle":
      mode === "dark" ? "rgba(141, 132, 232, 0.18)" : "rgba(141, 132, 232, 0.14)",
    "--warn": tokens.warning,
    "--warn-subtle": mode === "dark" ? "rgba(241, 189, 108, 0.2)" : "rgba(241, 189, 108, 0.18)",
    "--ok": tokens.success,
    "--ok-subtle": mode === "dark" ? "rgba(93, 162, 131, 0.2)" : "rgba(93, 162, 131, 0.18)",
    "--danger": tokens.destructive,
    "--danger-subtle": mode === "dark" ? "rgba(240, 106, 106, 0.2)" : "rgba(240, 106, 106, 0.18)",
    "--shadow-card": tokens.shadowLg,
    "--shadow-xl":
      mode === "dark"
        ? "0 0 0 1px #335fb5, 0 5px 20px 0 rgba(29, 31, 33, 0.3)"
        : "0 0 0 1px #335fb5, 0 5px 20px 0 rgba(117, 118, 119, 0.08)",
    "--ease-out": tokens.transitionEase,
    "--ease-in-out": "cubic-bezier(0.4, 0, 0.2, 1)",
    "--ease-spring": "cubic-bezier(0.34, 1.56, 0.64, 1)",
    "--duration-fast": tokens.transitionFast,
    "--duration-normal": tokens.transitionNormal,
    "--duration-slow": tokens.transitionSlow,
    "--font-body": tokens.fontSans,
  };
}

export function themeToStyleObject(theme: OConnorTheme, mode: ThemeMode = "system"): CSSProperties {
  const resolved = getResolvedMode(mode);
  const tokens = resolved === "dark" ? theme.dark : theme.light;
  const variables: Record<string, string> = {};

  for (const [key, variable] of Object.entries(TOKEN_VARIABLE_MAP)) {
    variables[variable] = tokens[key as keyof typeof TOKEN_VARIABLE_MAP] as string;
  }

  for (const [name, value] of Object.entries(getCompatibilityVariables(tokens, resolved))) {
    variables[name] = value;
  }

  for (const [name, value] of Object.entries(tokens.category)) {
    variables[`--category-${name}`] = value;
    variables[`--accent-${name}`] = value;
  }

  return variables as CSSProperties;
}

export function themeToCSS(
  theme: OConnorTheme,
  mode: ThemeMode = "system",
  selector = ":root",
): string {
  const vars = themeToStyleObject(theme, mode);
  const lines = Object.entries(vars)
    .map(([name, value]) => `  ${name}: ${String(value)};`)
    .join("\n");

  return `${selector} {\n${lines}\n}`;
}

export function applyTheme(
  theme: OConnorTheme,
  mode: ThemeMode = "system",
  target?: HTMLElement,
): "light" | "dark" {
  if (typeof document === "undefined") {
    return mode === "dark" ? "dark" : "light";
  }

  const root = target ?? document.documentElement;
  const resolved = getResolvedMode(mode);
  const variables = themeToStyleObject(theme, resolved);

  root.classList.toggle("dark", resolved === "dark");
  root.setAttribute("data-theme", theme.name);
  root.setAttribute("data-theme-mode", resolved);

  for (const [name, value] of Object.entries(variables)) {
    root.style.setProperty(name, String(value));
  }

  return resolved;
}
