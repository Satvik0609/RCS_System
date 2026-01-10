import Stepper from "../components/common/Stepper";
import PageHeader from "../components/common/PageHeader";
import { useNavigate } from "react-router-dom";

export default function CampaignCreative() {
  const navigate = useNavigate();

  return (
    <div className="max-w-6xl mx-auto space-y-8">

      {/* Page Header */}
      <PageHeader
        title="Compose Message"
        subtitle="Create the message content for your RCS campaign."
        breadcrumb={["Campaigns", "Creative"]}
      />

      {/* Stepper */}
      <Stepper currentStep={3} />

      {/* Main Card */}
      <div className="bg-white dark:bg-[#1a1625] border border-gray-200 dark:border-[#2a2a35] rounded-xl p-8 shadow-sm space-y-8">

        {/* Message Content */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Message Text <span className="text-red-500">*</span>
          </label>
          <textarea
            rows={4}
            placeholder="Enter your campaign message..."
            className="mt-1 w-full rounded-lg border border-gray-300 dark:border-[#2a2a35] bg-white dark:bg-[#131022] px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-600"
          />
          <p className="text-xs text-gray-500 mt-1">
            Keep the message short and engaging.
          </p>
        </div>

        {/* Rich Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {["Rich Card", "Suggested Actions", "Location Share"].map((feature) => (
            <label
              key={feature}
              className="flex items-center gap-3 border border-gray-200 dark:border-[#2a2a35] rounded-lg p-4 cursor-pointer hover:border-indigo-600"
            >
              <input type="checkbox" className="h-4 w-4 text-indigo-600" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                {feature}
              </span>
            </label>
          ))}
        </div>

        {/* Preview */}
        <div className="bg-gray-50 dark:bg-[#131022] border border-gray-200 dark:border-[#2a2a35] rounded-xl p-4">
          <p className="text-sm font-medium text-gray-900 dark:text-white mb-1">
            Preview
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            🎉 Diwali Mega Sale is Live! Get up to 50% OFF on electronics and fashion.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between pt-6 border-t border-gray-200 dark:border-[#2a2a35]">
          <button
            onClick={() => navigate("/campaign/recipients")}
            className="px-6 py-2 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-[#2a2a35]"
          >
            Back
          </button>

          <div className="flex gap-4">
            <button className="px-6 py-2 rounded-lg border border-gray-300 dark:border-[#2a2a35] text-gray-700 dark:text-gray-300">
              Save Draft
            </button>
            <button
              onClick={() => navigate("/campaign/schedule")}
              className="px-8 py-2 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700"
            >
              Next: Schedule
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
