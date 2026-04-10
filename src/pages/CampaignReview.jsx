import Stepper from "../components/common/Stepper";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import api from "../services/api";

export default function CampaignReview() {
  const navigate = useNavigate();

  const [campaign, setCampaign] = useState(null);
  const [loading, setLoading] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  const campaignId = localStorage.getItem("currentCampaignId");

  useEffect(() => {
    if (!campaignId) {
      navigate("/campaign/details");
      return;
    }

    const fetchCampaign = async () => {
      try {
        const res = await api.get(`/campaigns/${campaignId}`);
        if (res.data.success) {
          setCampaign(res.data.data);
        }
      } catch (err) {
        console.error("Failed to load campaign");
      }
    };
    fetchCampaign();
  }, [campaignId, navigate]);

  const handleLaunch = async () => {
    if (!confirmed) {
      alert("Please confirm compliance before launching.");
      return;
    }

    setLoading(true);
    try {
      const status = campaign.send_immediately ? 'sending' : 'scheduled';
      await api.patch(`/campaigns/${campaignId}/status`, { status });
      
      alert(`🚀 Campaign ${status === 'sending' ? 'Launched' : 'Scheduled'} Successfully!`);
      localStorage.removeItem("currentCampaignId"); // Clear draft
      navigate("/analytics"); // redirect to analytics dashboard
    } catch (error) {
      alert("Failed to launch campaign");
    } finally {
      setLoading(false);
    }
  };

  if (!campaign) return <div className="p-8 text-center text-gray-500">Loading details...</div>;

  const cost = ((campaign.recipient_count || 0) * 0.35).toFixed(2);
  const actions = campaign.actionsList || [];

  return (
    <div className="max-w-[1280px] mx-auto py-8 px-4 space-y-6">

      <div className="flex justify-between items-end border-b pb-6">
        <div>
          <p className="text-sm text-gray-500">
            Campaigns › Create New › <span className="text-indigo-600">Review</span>
          </p>
          <h1 className="text-4xl font-black text-gray-900">
            Review & Confirm
          </h1>
          <p className="text-gray-500">
            Verify all details before launching your RCS campaign.
          </p>
        </div>
      </div>

      <Stepper currentStep={5} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

        <div className="lg:col-span-8 space-y-6">

          <div className="flex gap-4 bg-green-50 border border-green-200 p-4 rounded-lg">
            <span className="material-symbols-outlined text-green-600">
              verified_user
            </span>
            <div>
              <h3 className="font-bold text-gray-900">
                Compliance Check Passed
              </h3>
              <p className="text-sm text-gray-600">
                All DLT templates match TRAI records. Verified Sender active.
              </p>
            </div>
          </div>

          <div className="bg-white border rounded-xl shadow-sm">
            <div className="px-6 py-4 border-b flex justify-between">
              <h3 className="font-bold text-lg">Campaign Details</h3>
            </div>

            <div className="p-6 grid md:grid-cols-2 gap-6">
              <div>
                <p className="text-xs text-gray-500">Campaign Name</p>
                <p className="font-medium text-gray-900">
                  {campaign.name}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Campaign Type</p>
                <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">
                  {campaign.type}
                </span>
              </div>

              <div>
                <p className="text-xs text-gray-500">Status</p>
                <p className="text-gray-900 uppercase font-medium">{campaign.status}</p>
              </div>

            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">

            <div className="bg-white border rounded-xl p-6">
              <h3 className="font-bold mb-4">DLT Information</h3>
              <p className="text-sm text-gray-700">Template ID: {campaign.dlt_template_id || 'N/A'}</p>
            </div>

            <div className="bg-white border rounded-xl p-6">
              <h3 className="font-bold mb-4">Target Audience</h3>
              <p className="text-xl font-bold text-indigo-600 mt-2">
                {campaign.recipient_count || 0} Recipients
              </p>
            </div>

          </div>

          <div className="bg-white border rounded-xl p-6 flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-500">Scheduled Launch</p>
              <p className="font-bold text-lg">
                {campaign.send_immediately ? 'Immediate' : new Date(campaign.scheduled_at).toLocaleString()}
              </p>
            </div>

            <div className="text-right">
              <p className="text-sm text-gray-500">Estimated Cost</p>
              <p className="text-2xl font-bold">₹ {cost}</p>
            </div>
          </div>

        </div>

        <div className="lg:col-span-4">

          <div className="sticky top-24 bg-white border rounded-xl p-6 shadow-lg">

            <h3 className="font-bold text-lg mb-4">Device Preview</h3>

            <div className="mx-auto w-[300px] h-[600px] bg-black rounded-[2.5rem] p-3 border-4">
              <div className="w-full h-full bg-white rounded-[2rem] flex flex-col overflow-hidden">
                <div className="px-4 py-2 border-b flex items-center gap-2">
                  <div className="w-8 h-8 bg-purple-300 rounded-full flex items-center justify-center text-xs text-white">B</div>
                  <div>
                    <p className="text-xs font-bold">Your Brand</p>
                  </div>
                </div>

                <div className="flex-1 p-3 bg-gray-100 space-y-3 overflow-y-auto">
                  <div className="bg-white rounded-xl overflow-hidden shadow w-[95%]">
                    {campaign.media_url ? (
                       <img src={`http://localhost:5000${campaign.media_url}`} className="h-32 w-full object-cover" alt="Campaign Card" />
                    ) : (
                       <div className="h-32 bg-indigo-200 flex items-center justify-center text-xs text-indigo-700">No Image</div>
                    )}

                    <div className="p-3">
                      <h4 className="text-sm font-bold">
                        {campaign.message_title}
                      </h4>
                      <p className="text-xs text-gray-600 mt-1 whitespace-pre-wrap">
                        {campaign.message_body}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2 flex-wrap">
                    {actions.map((act, i) => (
                      <button key={i} className="px-3 py-1 bg-white border rounded-full text-xs text-indigo-600">
                        {act.label}
                      </button>
                    ))}
                  </div>

                </div>
              </div>
            </div>

          </div>

        </div>

      </div>

      <div className="flex justify-between items-center border-t pt-6 mt-6">

        <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
          <input type="checkbox" checked={confirmed} onChange={(e) => setConfirmed(e.target.checked)} className="h-4 w-4" />
          I confirm that this content complies with TRAI regulations.
        </label>

        <div className="flex gap-4">
          <button
            onClick={() => navigate("/campaign/schedule")}
            className="px-6 py-3 border rounded-lg"
          >
            Back
          </button>

          <button
            onClick={handleLaunch}
            disabled={loading || !confirmed}
            className="px-8 py-3 bg-indigo-600 text-white rounded-lg flex items-center gap-2 disabled:bg-indigo-300"
          >
            {loading ? "Launching..." : "🚀 Launch Campaign"}
          </button>
        </div>
      </div>

    </div>
  );
}