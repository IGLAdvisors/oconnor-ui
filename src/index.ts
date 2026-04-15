// Utility
export { cn, type ClassValue } from "./lib/utils";
// Registry
export { UI_REGISTRY, type UIRegistryKey } from "./registry/ui-registry";
// Primitives
export { Button } from "./components/ui/button";
export { Input } from "./components/ui/input";
export { Divider } from "./components/ui/divider";
export { PasswordInput } from "./components/ui/password-input";
export { SocialLoginButton } from "./components/ui/social-login-button";
export { StepIndicator } from "./components/ui/step-indicator";
export { FormField } from "./components/ui/form-field";
export { PageShell } from "./components/ui/page-shell";
export { LogoHeader } from "./components/ui/logo-header";
export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "./components/ui/dropdown-menu";
export { Badge, type BadgeVariant } from "./components/ui/badge";
export { Checkbox } from "./components/ui/checkbox";
export {
  Select,
  SelectGroup,
  SelectValue,
  SelectTrigger,
  SelectContent,
  SelectLabel,
  SelectItem,
  SelectSeparator,
} from "./components/ui/select";
export { Label } from "./components/ui/label";
export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./components/ui/dialog";
// Card
export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "./components/ui/card";
// Table
export {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "./components/ui/table";
// Tabs
export { Tabs, TabsList, TabsTrigger, TabsContent } from "./components/ui/tabs";
// Sheet
export { Sheet, SheetContent, SheetHeader, SheetTitle, SheetClose } from "./components/ui/sheet";
// Textarea
export { Textarea } from "./components/ui/textarea";
// Progress
export { Progress } from "./components/ui/progress";
// HUD compatibility / screen-kit
export { EmptyState, PageHeader, Pill, ViewTabs, ToolbarButton } from "./hud-components";
export {
  DashboardPage,
  KanbanBoard,
  RecordDetailContent,
  RecordListPage,
  RightPanel,
  SplitListDetailPage,
  renderCell,
  type ActivityItem,
  type AssociationGroup,
  type DashboardMetric,
  type DashboardSection,
  type DetailProperty,
  type InboxItem,
  type InboxPageTab,
  type InboxSection,
  type InboxToolbarAction,
  type QuickFilter,
  type RecordListColumn,
  type SplitListSection,
} from "./hud-screens";
export {
  DashboardShell,
  FormShell,
  KanbanBoardShell,
  RecordDetailShell,
  SplitViewShell,
  TimelinePage,
  type DashboardShellProps,
  type FormFieldDefinition,
  type FormSectionDefinition,
  type FormShellProps,
  type KanbanBoardShellProps,
  type RecordDetailShellProps,
  type RecordDetailTab,
  type SplitViewShellProps,
  type TimelineEvent,
  type TimelinePageProps,
} from "./hud-shells";
export * from "./themes";
export * from "./templates";
