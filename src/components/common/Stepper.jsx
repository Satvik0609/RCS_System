import { useLocation } from "react-router-dom";

export default function Stepper() {
  const location = useLocation();

  const steps = [
    { label: "Details", path: "/campaign/details" },
    { label: "Audience", path: "/campaign/recipients" },
    { label: "Creative", path: "/campaign/creative" },
    { label: "Schedule", path: "/campaign/schedule" },
    { label: "Review", path: "/campaign/review" },
  ];

  const currentStepIndex = steps.findIndex(
    (step) => step.path === location.pathname
  );

  const currentStep = currentStepIndex + 1;
  const totalSteps = steps.length;

  return (
    <div className="bg-white border rounded-xl p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-3">
        <p className="text-sm font-semibold text-indigo-600">
          Step {currentStep} of {totalSteps}
        </p>

        {currentStep < totalSteps && (
          <p className="text-sm text-gray-500">
            Next: {steps[currentStepIndex + 1]?.label}
          </p>
        )}
      </div>

      {/* Progress Bar */}
      <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-indigo-600 rounded-full transition-all duration-300"
          style={{ width: `${(currentStep / totalSteps) * 100}%` }}
        />
      </div>

      {/* Step Labels */}
      <div className="grid grid-cols-5 text-xs mt-3 text-center">
        {steps.map((step, index) => (
          <span
            key={step.label}
            className={
              index + 1 === currentStep
                ? "text-indigo-600 font-semibold"
                : "text-gray-400"
            }
          >
            {step.label}
          </span>
        ))}
      </div>
    </div>
  );
}
