import Stepper from "../components/common/Stepper";
import { useNavigate } from "react-router-dom";

export default function CampaignSchedule() {
  const navigate = useNavigate();

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Schedule Campaign
        </h1>
        <p className="text-gray-500 mt-1">
          Define delivery timing and message validity.
        </p>
      </div>

      {/* Stepper */}
      <Stepper currentStep={4} />

      {/* Main Card */}
      <div className="bg-white border rounded-xl p-8 shadow-sm space-y-10">

        {/* Delivery Timing */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">
            Delivery Timing
          </h2>

          <div className="space-y-3">
            <label className="flex items-start gap-3 border rounded-lg p-4 cursor-pointer hover:border-indigo-500">
              <input type="radio" name="schedule" defaultChecked />
              <div>
                <p className="font-medium text-gray-900">
                  Send Immediately
                </p>
                <p className="text-xs text-gray-500">
                  Campaign will be queued for delivery after approval.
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
                  <input
                    type="date"
                    className="h-11 rounded-lg border px-4"
                  />
                  <input
                    type="time"
                    className="h-11 rounded-lg border px-4"
                  />
                </div>

                <p className="text-xs text-gray-500">
                  Promotional messages are allowed between 9 AM – 9 PM (IST).
                </p>
              </div>
            </label>
          </div>
        </div>

        {/* Message Validity */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">
            Message Validity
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
                Messages not delivered within this window will expire.
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Throughput Limit (TPS)
              </label>
              <input
                type="range"
                min="10"
                max="1000"
                step="10"
                defaultValue="100"
                className="w-full mt-3"
              />
              <p className="text-xs text-gray-500 mt-1">
                Control delivery speed to manage load.
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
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
    </div>
  );
}
