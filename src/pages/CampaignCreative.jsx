import Stepper from "../components/common/Stepper";
import { useNavigate } from "react-router-dom";

export default function CampaignCreative() {
  const navigate = useNavigate();

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Compose Message
        </h1>
        <p className="text-gray-500 mt-1">
          Create the message content for your RCS campaign.
        </p>
      </div>

      {/* Stepper */}
      <Stepper currentStep={3} />

      {/* Main Card */}
      <div className="bg-white border rounded-xl p-8 shadow-sm space-y-8">

        {/* Message Content */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Message Text <span className="text-red-500">*</span>
          </label>
          <textarea
            rows={4}
            placeholder="Enter your campaign message..."
            className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-600"
          />
          <p className="text-xs text-gray-500 mt-1">
            Keep the message short and engaging.
          </p>
        </div>

        {/* Rich Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            "Rich Card",
            "Suggested Actions",
            "Location Share",
          ].map((feature) => (
            <label
              key={feature}
              className="flex items-center gap-3 border rounded-lg p-4 cursor-pointer hover:border-indigo-600"
            >
              <input type="checkbox" className="h-4 w-4" />
              <span className="text-sm font-medium text-gray-900">
                {feature}
              </span>
            </label>
          ))}
        </div>

        {/* Preview */}
        <div className="border rounded-lg p-4 bg-gray-50">
          <p className="text-sm font-medium text-gray-900 mb-1">
            Preview
          </p>
          <p className="text-sm text-gray-600">
            🎉 Diwali Mega Sale is Live! Get up to 50% OFF on electronics and fashion.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between pt-6 border-t">
          <button
            onClick={() => navigate("/campaign/recipients")}
            className="px-6 py-2 rounded-lg text-gray-600 hover:bg-gray-100"
          >
            Back
          </button>

          <div className="flex gap-4">
            <button className="px-6 py-2 rounded-lg border text-gray-700">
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
