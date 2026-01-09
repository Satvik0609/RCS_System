export default function Stepper({ currentStep }) {
  const steps = [
    "Details",
    "Audience",
    "Creative",
    "Schedule",
    "Review",
  ];

  return (
    <div className="bg-white border rounded-xl p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-3">
        <p className="text-sm font-semibold text-indigo-600">
          Step {currentStep} of {steps.length}
        </p>

        {currentStep < steps.length && (
          <p className="text-sm text-gray-500">
            Next: {steps[currentStep]}
          </p>
        )}
      </div>

      {/* Progress Bar */}
      <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-indigo-600 rounded-full transition-all duration-300"
          style={{ width: `${(currentStep / steps.length) * 100}%` }}
        />
      </div>

      {/* Step Labels */}
      <div className="grid grid-cols-5 text-xs mt-3 text-center">
        {steps.map((step, index) => (
          <span
            key={step}
            className={
              index + 1 === currentStep
                ? "text-indigo-600 font-semibold"
                : "text-gray-400"
            }
          >
            {step}
          </span>
        ))}
      </div>
    </div>
  );
}
