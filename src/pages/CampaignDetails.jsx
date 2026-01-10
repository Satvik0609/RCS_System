import Stepper from "../components/common/Stepper";
import { useNavigate } from "react-router-dom";


export default function CampaignDetails() {
    const navigate = useNavigate();

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Page Header */}
      <div>
        <p className="text-sm text-gray-500 mb-1">
  Campaigns <span className="mx-1">›</span> New Campaign
</p>

        <h1 className="text-3xl font-bold text-gray-900">
          Campaign Details
        </h1>
        <p className="text-gray-500 mt-1">
          Configure the core metadata for your RCS outreach.
        </p>
      </div>

      {/* Stepper */}
      <Stepper currentStep={1} />

      {/* Main Card */}
<div className="bg-white dark:bg-[#1a1625] border border-gray-200 dark:border-[#2a2a35] rounded-xl p-8 shadow-sm">
        
        {/* General Information */}
        <div className="space-y-6">
          <h2 className="text-lg font-semibold flex items-center gap-2 text-gray-900">
  <span className="material-symbols-outlined text-indigo-600 text-[20px]">
    info
  </span>
  General Information
</h2>


          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Campaign Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="e.g., Diwali Promotional Blast 2024"
                className="mt-1 w-full h-11 rounded-lg border border-gray-300 px-4 focus:outline-none focus:ring-2 focus:ring-indigo-600"
              />
              <p className="text-xs text-gray-500 mt-1">
                Internal name used for reporting.
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Campaign Type <span className="text-red-500">*</span>
              </label>
              <select className="mt-1 w-full h-11 rounded-lg border border-gray-300 px-4 focus:outline-none focus:ring-2 focus:ring-indigo-600">
                <option value="">Select an objective</option>
                <option>Promotional</option>
                <option>Transactional</option>
                <option>Service / Update</option>
                <option>OTP</option>
              </select>
              <p className="text-xs text-gray-500 mt-1">
                Ensure consistency with your DLT registration.
              </p>
            </div>
          </div>
        </div>

        {/* RCS Capabilities */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold flex items-center gap-2 text-gray-900 dark:text-white">
  <span className="material-symbols-outlined text-indigo-600 text-[20px]">
    smartphone
  </span>
  RCS Capabilities
</h2>


          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { label: "Rich Cards", desc: "Enable rich cards" },
              { label: "Suggested Actions", desc: "Enable suggested actions" },
              { label: "Location Share", desc: "Enable location share" },
            ].map((item) => (
              <label
                key={item.label}
                className="flex items-start gap-3 border rounded-lg p-4 cursor-pointer hover:border-indigo-500"
              >
                <input
                  type="checkbox"
                  className="mt-1 h-4 w-4 text-indigo-600"
                />
                <div>
                  <p className="font-medium text-gray-900">
                    {item.label}
                  </p>
                  <p className="text-xs text-gray-500">
                    {item.desc}
                  </p>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between pt-6 border-t">
          <button className="px-6 py-2 rounded-lg text-gray-600 hover:bg-gray-100">
            Cancel
          </button>

          <div className="flex gap-4">
            <button className="px-6 py-2 rounded-lg border text-gray-700">
              Save Draft
            </button>
            <button
  onClick={() => navigate("/campaign/recipients")}
  className="px-8 py-2 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700"
>
  Next: Audience
</button>
          </div>
        </div>

      </div>
    </div>
  );
}
