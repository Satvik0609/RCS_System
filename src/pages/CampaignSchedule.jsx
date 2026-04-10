import Stepper from "../components/common/Stepper";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import api from "../services/api";

export default function CampaignSchedule() {
  const navigate = useNavigate();

  const [sendImmediately, setSendImmediately] = useState(true);
  const [scheduledDate, setScheduledDate] = useState("");
  const [scheduledTime, setScheduledTime] = useState("");
  const [expirationHours, setExpirationHours] = useState(24);
  const [throughputLimit, setThroughputLimit] = useState(500);

  const [loading, setLoading] = useState(false);
  const [campaignDetails, setCampaignDetails] = useState(null);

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
          setCampaignDetails(res.data.data);
        }
      } catch (err) {
        console.error("Failed to load campaign");
      }
    };
    fetchCampaign();
  }, [campaignId, navigate]);

  const handleNext = async () => {
    setLoading(true);
    try {
      let scheduled_at = null;
      if (!sendImmediately && scheduledDate && scheduledTime) {
        scheduled_at = `${scheduledDate} ${scheduledTime}:00`;
      }

      await api.post(`/campaigns/${campaignId}/schedule`, {
        send_immediately: sendImmediately,
        scheduled_at,
        expiration_hours: expirationHours,
        throughput_limit: throughputLimit
      });

      navigate("/campaign/review");
    } catch (error) {
      alert("Failed to save schedule");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Schedule Campaign
        </h1>
        <p className="text-gray-500 mt-1">
          Define delivery timing and message validity.
        </p>
      </div>

      <Stepper currentStep={4} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white border rounded-xl p-6 shadow-sm space-y-4">
            <h2 className="text-lg font-semibold flex items-center gap-2 text-gray-900">
              <span className="material-symbols-outlined text-indigo-600">
                calendar_today
              </span>
              Delivery Timing
            </h2>

            <label className="flex items-start gap-3 border rounded-lg p-4 cursor-pointer hover:border-indigo-500">
              <input 
                type="radio" 
                name="schedule" 
                checked={sendImmediately} 
                onChange={() => setSendImmediately(true)} 
              />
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
              <input 
                type="radio" 
                name="schedule" 
                checked={!sendImmediately} 
                onChange={() => setSendImmediately(false)} 
              />
              <div className="w-full space-y-3">
                <p className="font-medium text-gray-900">
                  Schedule for Later
                </p>

                {!sendImmediately && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                    <input 
                      type="date" 
                      value={scheduledDate}
                      onChange={(e) => setScheduledDate(e.target.value)}
                      className="h-11 rounded-lg border px-4" 
                    />
                    <input 
                      type="time" 
                      value={scheduledTime}
                      onChange={(e) => setScheduledTime(e.target.value)}
                      className="h-11 rounded-lg border px-4" 
                    />
                  </div>
                )}
                <p className="text-xs text-gray-500">
                  Promotional messages allowed between 9 AM – 9 PM (IST).
                </p>
              </div>
            </label>
          </div>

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
                <select 
                  value={expirationHours}
                  onChange={(e) => setExpirationHours(parseInt(e.target.value))}
                  className="mt-1 w-full h-11 rounded-lg border px-4"
                >
                  <option value={24}>24 Hours (Recommended)</option>
                  <option value={48}>48 Hours</option>
                  <option value={72}>72 Hours</option>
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
                  value={throughputLimit}
                  onChange={(e) => setThroughputLimit(parseInt(e.target.value))}
                  className="w-full mt-3"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Limit to <strong>{throughputLimit} messages/min</strong>
                </p>
              </div>
            </div>
          </div>

          <div className="flex justify-between pt-6 border-t">
            <button
              onClick={() => navigate("/campaign/creative")}
              className="px-6 py-2 rounded-lg text-gray-600 hover:bg-gray-100"
            >
              Back
            </button>

            <button
              onClick={handleNext}
              disabled={loading}
              className="px-8 py-2 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700"
            >
              {loading ? "Saving..." : "Next: Review"}
            </button>
          </div>
        </div>

        <div className="lg:col-span-4">
          <div className="bg-white border rounded-xl p-6 shadow-sm sticky top-24">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Estimated Cost
            </h3>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Recipients</span>
                <span className="font-medium">{campaignDetails?.recipient_count || 0}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">Cost / Message</span>
                <span className="font-medium">₹0.35</span>
              </div>

              <div className="border-t pt-3 flex justify-between font-semibold">
                <span>Total</span>
                <span>₹{((campaignDetails?.recipient_count || 0) * 0.35).toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
