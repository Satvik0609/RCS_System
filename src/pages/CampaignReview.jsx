import Stepper from "../components/common/Stepper";
import { useNavigate } from "react-router-dom";

export default function CampaignReview() {
  const navigate = useNavigate();

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Review & Confirm
        </h1>
        <p className="text-gray-500 mt-1">
          Verify all details before launching your RCS campaign.
        </p>
      </div>

      {/* Stepper */}
      <Stepper currentStep={4} />

      {/* Main Card */}
      <div className="bg-white border rounded-xl p-8 shadow-sm space-y-10">

        {/* Campaign Summary */}
        <div className="space-y-6">
          <h2 className="text-lg font-semibold text-gray-900">
            Campaign Summary
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-xs text-gray-500 uppercase">Campaign Name</p>
              <p className="font-medium text-gray-900">
                Diwali Promotional Campaign
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-500 uppercase">Campaign Type</p>
              <p className="font-medium text-gray-900">
                Promotional
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-500 uppercase">Audience Size</p>
              <p className="font-medium text-gray-900">
                12,450 Recipients
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-500 uppercase">Schedule</p>
              <p className="font-medium text-gray-900">
                Scheduled – Oct 24, 10:00 AM
              </p>
            </div>
          </div>
        </div>

        {/* Compliance Confirmation */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-start gap-3">
          <input type="checkbox" className="mt-1" />
          <p className="text-sm text-green-800">
            I confirm that this campaign complies with all TRAI DLT regulations
            and company messaging policies.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between pt-6 border-t">
          <button
            onClick={() => navigate("/campaign/schedule")}
            className="px-6 py-2 rounded-lg border text-gray-700 hover:bg-gray-50"
          >
            Back
          </button>

          <button
            onClick={() => alert("Campaign Launched (UI only)")}
            className="px-8 py-2 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700"
          >
            Launch Campaign
          </button>
        </div>

      </div>
    </div>
  );
}
