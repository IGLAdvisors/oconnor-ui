import type { TemplateKit } from "../types";

export { LoginPage, type LoginPageProps, type SocialProvider } from "./LoginPage";
export { SignupPage, type SignupPageProps } from "./SignupPage";
export {
  OnboardingWizard,
  type OnboardingStep,
  type OnboardingWizardProps,
} from "./OnboardingWizard";
export { DashboardLayout, type DashboardLayoutProps } from "./DashboardLayout";
export { SettingsPage, type SettingsPageProps, type SettingsSection } from "./SettingsPage";
export { ListPage, type ListPageProps } from "./ListPage";
export { DetailPage, type DetailPageProps } from "./DetailPage";

export const workspaceTemplateKit: TemplateKit = {
  name: "workspace",
  displayName: "Workspace",
  description: "Warm, application-grade page compositions for authenticated products.",
  recommendedTheme: "workspace",
  pages: [
    "LoginPage",
    "SignupPage",
    "OnboardingWizard",
    "DashboardLayout",
    "SettingsPage",
    "ListPage",
    "DetailPage",
  ],
};
