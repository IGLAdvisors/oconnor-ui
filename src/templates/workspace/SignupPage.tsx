import { useState, type ReactNode } from "react";

import { Button } from "../../components/ui/button";
import { Card, CardContent, CardHeader } from "../../components/ui/card";
import { Divider } from "../../components/ui/divider";
import { FormField } from "../../components/ui/form-field";
import { Input } from "../../components/ui/input";
import { LogoHeader } from "../../components/ui/logo-header";
import { PageShell } from "../../components/ui/page-shell";
import { PasswordInput } from "../../components/ui/password-input";
import { SocialLoginButton } from "../../components/ui/social-login-button";
import type { SocialProvider } from "./LoginPage";

export interface SignupPageProps {
  appName?: string;
  logo?: ReactNode;
  socialProviders?: SocialProvider[];
  onSubmit?: (values: {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
  }) => void;
  onLoginClick?: () => void;
  error?: string;
  loading?: boolean;
}

export function SignupPage({
  appName = "App",
  logo,
  socialProviders = [],
  onSubmit,
  onLoginClick,
  error,
  loading = false,
}: SignupPageProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const confirmPasswordFieldProps = {
    id: "signup-confirm-password",
    label: "Confirm password",
    ...(error ? { error } : {}),
  };

  return (
    <PageShell>
      <Card>
        <CardHeader className="space-y-6">
          <LogoHeader
            logo={logo}
            title={`Create your ${appName} account`}
            subtitle="Set up your workspace credentials"
          />
        </CardHeader>
        <CardContent className="grid gap-4">
          {socialProviders.map((provider) => (
            <SocialLoginButton
              key={provider.name}
              provider={provider.name}
              icon={provider.icon}
              onClick={provider.onClick}
              disabled={loading}
            />
          ))}
          {socialProviders.length > 0 ? <Divider label="or" /> : null}
          <form
            className="grid gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              onSubmit?.({ name, email, password, confirmPassword });
            }}
          >
            <FormField id="signup-name" label="Full name">
              <Input
                id="signup-name"
                autoComplete="name"
                placeholder="James O'Connor"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </FormField>
            <FormField id="signup-email" label="Email">
              <Input
                id="signup-email"
                type="email"
                autoComplete="email"
                placeholder="you@company.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </FormField>
            <FormField id="signup-password" label="Password">
              <PasswordInput
                id="signup-password"
                autoComplete="new-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </FormField>
            <FormField {...confirmPasswordFieldProps}>
              <PasswordInput
                id="signup-confirm-password"
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
              />
            </FormField>
            <div className="flex justify-end">
              <Button type="button" variant="link" className="px-0 text-sm" onClick={onLoginClick}>
                Already have an account?
              </Button>
            </div>
            <Button type="submit" variant="primary" disabled={loading}>
              {loading ? "Creating account..." : "Create account"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </PageShell>
  );
}
