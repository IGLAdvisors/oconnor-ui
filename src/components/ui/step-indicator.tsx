import { cn } from "../../lib/utils";

export interface StepIndicatorItem {
  key: string;
  label: string;
  description?: string;
}

export interface StepIndicatorProps {
  steps: StepIndicatorItem[];
  currentStep: number;
  className?: string;
}

export function StepIndicator({ steps, currentStep, className }: StepIndicatorProps) {
  return (
    <ol className={cn("grid gap-3", className)}>
      {steps.map((step, index) => {
        const status =
          index < currentStep ? "complete" : index === currentStep ? "current" : "upcoming";

        return (
          <li key={step.key} className="flex items-start gap-3">
            <div className="flex flex-col items-center gap-2">
              <span
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full border text-sm font-medium transition-colors",
                  status === "complete" && "border-primary bg-primary text-primary-foreground",
                  status === "current" && "border-primary bg-card text-foreground",
                  status === "upcoming" && "border-border bg-muted text-muted-foreground",
                )}
              >
                {index + 1}
              </span>
              {index < steps.length - 1 ? <span className="h-6 w-px bg-border" /> : null}
            </div>
            <div className="grid gap-1 pt-1">
              <div
                className={cn(
                  "text-sm font-medium",
                  status === "upcoming" ? "text-muted-foreground" : "text-foreground",
                )}
              >
                {step.label}
              </div>
              {step.description ? (
                <div className="text-sm text-muted-foreground">{step.description}</div>
              ) : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
