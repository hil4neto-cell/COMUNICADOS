import { ChevronLeft, ChevronRight } from "lucide-react";
import type { RequestStepId } from "./requestTypes";
import type { requestSteps } from "./requestConfig";

type StepConfig = (typeof requestSteps)[number];

type RequestStepperProps = {
  currentStep: RequestStepId;
  completedSteps: RequestStepId[];
  steps: StepConfig[];
  summaries: Partial<Record<RequestStepId, string>>;
  onStepClick: (stepId: RequestStepId) => void;
};

export function RequestStepper({ currentStep, completedSteps, steps, summaries, onStepClick }: RequestStepperProps) {
  const currentIndex = steps.findIndex((step) => step.id === currentStep);
  const visibleSteps = getVisibleSteps(steps, currentIndex);

  return (
    <div className="request-progress" aria-label="Etapas da solicitação">
      <div className="request-stepper compact-stepper">
        {visibleSteps.map((step, visibleIndex) => {
          const absoluteIndex = steps.findIndex((item) => item.id === step.id);
          const isCurrent = currentStep === step.id;
          const isCompleted = completedSteps.includes(step.id);
          const isPrevious = absoluteIndex < currentIndex;
          const isNext = absoluteIndex > currentIndex;

          return (
            <button
              className={isCurrent ? "stepper-item current" : isCompleted ? "stepper-item completed" : "stepper-item upcoming"}
              type="button"
              onClick={() => isCompleted ? onStepClick(step.id) : undefined}
              disabled={!isCurrent && !isCompleted}
              key={step.id}
              title={isCompleted ? `Voltar para ${step.label}` : step.label}
              data-position={visibleIndex + 1}
            >
              {isPrevious ? <ChevronLeft className="stepper-side-icon" size={12} /> : null}
              <span>{absoluteIndex + 1}</span>
              <strong>{step.label}</strong>
              {isNext ? <ChevronRight className="stepper-side-icon" size={12} /> : null}
            </button>
          );
        })}
      </div>

      {completedSteps.length > 0 ? (
        <div className="request-summary-row" aria-label="Resumo das respostas anteriores">
          {completedSteps.map((stepId) => summaries[stepId] ? <span key={stepId}>{summaries[stepId]}</span> : null)}
        </div>
      ) : null}
    </div>
  );
}

function getVisibleSteps(steps: StepConfig[], currentIndex: number) {
  if (currentIndex <= 0) return steps.slice(0, 3);
  if (currentIndex >= steps.length - 1) return steps.slice(-3);
  return steps.slice(currentIndex - 1, currentIndex + 2);
}
