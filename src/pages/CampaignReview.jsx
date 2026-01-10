import Stepper from "../components/common/Stepper";
import { useNavigate } from "react-router-dom";

export default function CampaignReview() {
  const navigate = useNavigate();

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Page Header */}
      <div>
        <p className="text-sm text-gray-500 mb-1">
          Campaigns <span className="mx-1">›</span> Create New
        </p>
        <h1 className="text-3xl font-bold text-gray-900">
          Review & Confirm
        </h1>
        <p className="text-gray-500 mt-1">
          Verify all details before launching your RCS campaign.
        </p>
      </div>

      {/* Stepper */}
      <Stepper currentStep={5} />

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* LEFT COLUMN */}
        <div className="lg:col-span-8 space-y-6">
          {/* Campaign Summary */}
          <div className="bg-white border rounded-xl p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Campaign Details
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-xs uppercase text-gray-500">
                  Campaign Name
                </p>
                <p className="font-medium text-gray-900">
                  Diwali Promotional Campaign
                </p>
              </div>

              <div>
                <p className="text-xs uppercase text-gray-500">
                  Campaign Type
                </p>
                <span className="inline-flex px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-700">
                  Promotional
                </span>
              </div>

              <div>
                <p className="text-xs uppercase text-gray-500">
                  Audience Size
                </p>
                <p className="font-medium text-gray-900">
                  12,450 recipients
                </p>
              </div>

              <div>
                <p className="text-xs uppercase text-gray-500">
                  Schedule
                </p>
                <p className="font-medium text-gray-900">
                  Oct 24, 2024 · 10:00 AM
                </p>
              </div>
            </div>
          </div>

          {/* Compliance Alert */}
          <div className="flex gap-3 items-start bg-green-50 border border-green-200 rounded-lg p-4">
            <span className="material-symbols-outlined text-green-600 mt-0.5">
              verified_user
            </span>
            <p className="text-sm text-green-800">
              All DLT templates are verified and sender headers are approved.
              No compliance issues detected.
            </p>
          </div>

          {/* Confirmation */}
          <div className="flex items-start gap-3 bg-white border rounded-lg p-4">
            <input type="checkbox" className="mt-1" />
            <p className="text-sm text-gray-700">
              I confirm that this campaign complies with all TRAI DLT
              regulations and company policies.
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

        {/* RIGHT COLUMN */}
        <div className="lg:col-span-4 space-y-6">
          {/* Cost Summary */}
          <div className="bg-white border rounded-xl p-6 shadow-sm sticky top-24">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Estimated Cost
            </h3>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">RCS Messages</span>
                <span className="font-medium">₹4,357.50</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">Platform Fee</span>
                <span className="font-medium">₹0.00</span>
              </div>

              <div className="border-t pt-3 flex justify-between font-semibold">
                <span>Total</span>
                <span>₹4,357.50</span>
              </div>
            </div>

            <div className="mt-4 bg-amber-50 border border-amber-200 rounded-lg p-3 text-sm text-amber-800">
              Ensure your wallet has sufficient balance before launch.
            </div>
          </div>

          {/* Message Preview */}
          <div className="bg-white border rounded-xl p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">
              Message Preview
            </h3>

            <div className="bg-gray-50 border rounded-lg p-3 text-sm text-gray-700">
              🎉 <strong>Diwali Mega Sale!</strong>
              <br />
              Get up to 50% OFF on electronics, fashion, and home decor.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
