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

export interface SocialProvider {
  name: string;
  icon?: ReactNode;
  onClick: () => void;
}

export interface LoginPageProps {
  appName?: string;
  logo?: ReactNode;
  socialProviders?: SocialProvider[];
  onSubmit?: (email: string, password: string) => void;
  onSignupClick?: () => void;
  onForgotPasswordClick?: () => void;
  error?: string;
  loading?: boolean;
}

export function LoginPage({
  appName = "App",
  logo,
  socialProviders = [],
  onSubmit,
  onSignupClick,
  onForgotPasswordClick,
  error,
  loading = false,
}: LoginPageProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const passwordFieldProps = {
    id: "login-password",
    label: "Password",
    ...(error ? { error } : {}),
  };

  return (
    <PageShell>
      <Card>
        <CardHeader className="space-y-6">
          <LogoHeader logo={logo} title={`Welcome to ${appName}`} subtitle="Sign in to continue" />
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
              onSubmit?.(email, password);
            }}
          >
            <FormField id="login-email" label="Email">
              <Input
                id="login-email"
                type="email"
                autoComplete="email"
                placeholder="you@company.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </FormField>
            <FormField {...passwordFieldProps}>
              <PasswordInput
                id="login-password"
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </FormField>
            <div className="flex items-center justify-between gap-3 text-sm">
              <Button
                type="button"
                variant="link"
                className="px-0 text-sm"
                onClick={onForgotPasswordClick}
              >
                Forgot password?
              </Button>
              <Button type="button" variant="link" className="px-0 text-sm" onClick={onSignupClick}>
                Create account
              </Button>
            </div>
            <Button type="submit" variant="primary" disabled={loading}>
              {loading ? "Signing in..." : "Sign in"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </PageShell>
  );
}
