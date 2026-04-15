import { useMemo, useState, type ReactNode } from "react";

import { Button } from "../../components/ui/button";
import { Card, CardContent, CardHeader } from "../../components/ui/card";
import { StepIndicator, type StepIndicatorItem } from "../../components/ui/step-indicator";

export interface OnboardingStep extends StepIndicatorItem {
  content: ReactNode;
}

export interface OnboardingWizardProps {
  title?: string;
  description?: string;
  steps: OnboardingStep[];
  initialStep?: number;
  onComplete?: () => void;
  onStepChange?: (stepIndex: number) => void;
  onSkip?: () => void;
}

export function OnboardingWizard({
  title = "Set up your workspace",
  description = "Complete the essentials before entering the app.",
  steps,
  initialStep = 0,
  onComplete,
  onStepChange,
  onSkip,
}: OnboardingWizardProps) {
  const [currentStep, setCurrentStep] = useState(initialStep);
  const step = steps[currentStep];

  const indicatorSteps = useMemo(
    () =>
      steps.map(({ key, label, description: stepDescription }) => ({
        key,
        label,
        ...(stepDescription ? { description: stepDescription } : {}),
      })),
    [steps],
  );

  if (!step) return null;

  return (
    <div className="grid gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
      <StepIndicator
        className="rounded-xl border border-border bg-card p-6"
        steps={indicatorSteps}
        currentStep={currentStep}
      />
      <Card>
        <CardHeader className="grid gap-2">
          <h1 className="text-2xl font-medium text-foreground">{title}</h1>
          <p className="text-sm text-muted-foreground">{description}</p>
        </CardHeader>
        <CardContent className="grid gap-6">
          <div className="grid gap-2">
            <h2 className="text-lg font-medium text-foreground">{step.label}</h2>
            {step.description ? (
              <p className="text-sm text-muted-foreground">{step.description}</p>
            ) : null}
          </div>
          <div>{step.content}</div>
          <div className="flex items-center justify-between gap-3">
            <div>
              {onSkip ? (
                <Button variant="ghost" onClick={onSkip}>
                  Skip for now
                </Button>
              ) : null}
            </div>
            <div className="flex gap-3">
              <Button
                variant="outline"
                disabled={currentStep === 0}
                onClick={() => {
                  const nextStep = Math.max(currentStep - 1, 0);
                  setCurrentStep(nextStep);
                  onStepChange?.(nextStep);
                }}
              >
                Back
              </Button>
              <Button
                variant="primary"
                onClick={() => {
                  if (currentStep === steps.length - 1) {
                    onComplete?.();
                    return;
                  }
                  const nextStep = currentStep + 1;
                  setCurrentStep(nextStep);
                  onStepChange?.(nextStep);
                }}
              >
                {currentStep === steps.length - 1 ? "Finish" : "Continue"}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
