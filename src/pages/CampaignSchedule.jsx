import Stepper from "../components/common/Stepper";
import { useNavigate } from "react-router-dom";

export default function CampaignSchedule() {
  const navigate = useNavigate();

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Page Header */}
      <div>
        <p className="text-sm text-gray-500 mb-1">
          Campaigns <span className="mx-1">›</span> Create New
        </p>

        <h1 className="text-3xl font-bold text-gray-900">
          Schedule Campaign
        </h1>
        <p className="text-gray-500 mt-1">
          Define delivery timing and message validity.
        </p>
      </div>

      {/* Stepper */}
      <Stepper currentStep={4} />

      {/* Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* LEFT COLUMN */}
        <div className="lg:col-span-8 space-y-6">
          {/* Delivery Timing */}
          <div className="bg-white border rounded-xl p-6 shadow-sm space-y-4">
            <h2 className="text-lg font-semibold flex items-center gap-2 text-gray-900">
              <span className="material-symbols-outlined text-indigo-600">
                calendar_today
              </span>
              Delivery Timing
            </h2>

            <label className="flex items-start gap-3 border rounded-lg p-4 cursor-pointer hover:border-indigo-500">
              <input type="radio" name="schedule" defaultChecked />
              <div>
                <p className="font-medium text-gray-900">
                  Send Immediately
                </p>
                <p className="text-xs text-gray-500">
                  Campaign will be queued after approval.
                </p>
              </div>
            </label>

            <label className="flex items-start gap-3 border rounded-lg p-4 cursor-pointer hover:border-indigo-500">
              <input type="radio" name="schedule" />
              <div className="w-full space-y-3">
                <p className="font-medium text-gray-900">
                  Schedule for Later
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input type="date" className="h-11 rounded-lg border px-4" />
                  <input type="time" className="h-11 rounded-lg border px-4" />
                </div>

                <p className="text-xs text-gray-500">
                  Promotional messages allowed between 9 AM – 9 PM (IST).
                </p>
              </div>
            </label>
          </div>

          {/* Message Validity */}
          <div className="bg-white border rounded-xl p-6 shadow-sm space-y-4">
            <h2 className="text-lg font-semibold flex items-center gap-2 text-gray-900">
              <span className="material-symbols-outlined text-indigo-600">
                speed
              </span>
              Message Validity & Throttling
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Expiration Period
                </label>
                <select className="mt-1 w-full h-11 rounded-lg border px-4">
                  <option>24 Hours (Recommended)</option>
                  <option>48 Hours</option>
                  <option>72 Hours</option>
                </select>
                <p className="text-xs text-gray-500 mt-1">
                  Messages not delivered will expire.
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Throughput Limit
                </label>
                <input
                  type="range"
                  min="100"
                  max="1000"
                  step="100"
                  defaultValue="500"
                  className="w-full mt-3"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Limit to <strong>500 messages/min</strong>
                </p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-between pt-6 border-t">
            <button
              onClick={() => navigate("/campaign/creative")}
              className="px-6 py-2 rounded-lg text-gray-600 hover:bg-gray-100"
            >
              Back
            </button>

            <button
              onClick={() => navigate("/campaign/review")}
              className="px-8 py-2 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700"
            >
              Next: Review
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="lg:col-span-4">
          <div className="bg-white border rounded-xl p-6 shadow-sm sticky top-24">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Estimated Cost
            </h3>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Recipients</span>
                <span className="font-medium">12,450</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">Cost / Message</span>
                <span className="font-medium">₹0.35</span>
              </div>

              <div className="border-t pt-3 flex justify-between font-semibold">
                <span>Total</span>
                <span>₹4,357.50</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
