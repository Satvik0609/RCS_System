import { useState, useEffect } from "react";
import Stepper from "../components/common/Stepper";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function CampaignDetails() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    type: "",
    rich_cards: false,
    suggested_actions: false,
    location_share: false
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Retrieve draft if returning
  useEffect(() => {
    const fetchDraft = async () => {
      const id = localStorage.getItem('currentCampaignId');
      if (id) {
        try {
          const res = await api.get(`/campaigns/${id}`);
          if (res.data.success) {
            setFormData({
              name: res.data.data.name || "",
              type: res.data.data.type || "",
              rich_cards: !!res.data.data.rich_cards,
              suggested_actions: !!res.data.data.suggested_actions,
              location_share: !!res.data.data.location_share
            });
          }
        } catch (err) {
          console.error("Failed to load campaign draft");
        }
      }
    };
    fetchDraft();
  }, []);

  const handleNext = async () => {
    if (!formData.name || !formData.type) {
      setError("Please fill required fields (Name and Type).");
      return;
    }
    setError("");
    setLoading(true);

    try {
      const id = localStorage.getItem('currentCampaignId');
      const payload = { ...formData, id: id ? id : undefined };

      const res = await api.post('/campaigns', payload);

      if (res.data.success) {
        localStorage.setItem("currentCampaignId", res.data.campaignId);

        localStorage.setItem(
          "campaignDetails",
          JSON.stringify({
            name: formData.name,
            type: formData.type,
            rich_cards: formData.rich_cards,
            suggested_actions: formData.suggested_actions,
            location_share: formData.location_share
          })
        );

        navigate("/campaign/recipients");
      }
    } catch (err) {
      setError("Failed to save campaign details.");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveDraft = async () => {
    if (!formData.name || !formData.type) {
      setError("Please fill required fields (Name and Type).");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const id = localStorage.getItem('currentCampaignId');
      const payload = { ...formData, id: id ? id : undefined };
      const res = await api.post('/campaigns', payload);
      if (res.data.success) {
        localStorage.setItem("currentCampaignId", res.data.campaignId);

        localStorage.setItem(
          "campaignDetails",
          JSON.stringify({
            name: formData.name,
            type: formData.type,
            rich_cards: formData.rich_cards,
            suggested_actions: formData.suggested_actions,
            location_share: formData.location_share
          })
        );

        alert("Draft saved successfully!");
      }
    } catch (err) {
      setError("Failed to save draft.");
    } finally {
      setLoading(false);
    }
  };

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

      <Stepper currentStep={1} />

      <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm">

        {error && <div className="mb-4 text-red-500 text-sm font-medium">{error}</div>}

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
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Diwali Promotional Blast 2024"
                className="mt-1 w-full h-11 rounded-lg border border-gray-300 px-4 focus:outline-none focus:ring-2 focus:ring-indigo-600"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Campaign Type <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="mt-1 w-full h-11 rounded-lg border border-gray-300 px-4 focus:outline-none focus:ring-2 focus:ring-indigo-600"
              >
                <option value="">Select an objective</option>
                <option>Promotional</option>
                <option>Transactional</option>
                <option>Service / Update</option>
                <option>OTP</option>
              </select>
            </div>
          </div>
        </div>

        {/* RCS Capabilities */}
        <div className="space-y-4 mt-8">
          <h2 className="text-lg font-semibold flex items-center gap-2 text-gray-900">
            <span className="material-symbols-outlined text-indigo-600 text-[20px]">
              smartphone
            </span>
            RCS Capabilities
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <label className="flex items-start gap-3 border rounded-lg p-4 cursor-pointer hover:border-indigo-500">
              <input type="checkbox" checked={formData.rich_cards} onChange={(e) => setFormData({ ...formData, rich_cards: e.target.checked })} className="mt-1 h-4 w-4 text-indigo-600" />
              <div>
                <p className="font-medium text-gray-900">Rich Cards</p>
                <p className="text-xs text-gray-500">Enable rich cards</p>
              </div>
            </label>
            <label className="flex items-start gap-3 border rounded-lg p-4 cursor-pointer hover:border-indigo-500">
              <input type="checkbox" checked={formData.suggested_actions} onChange={(e) => setFormData({ ...formData, suggested_actions: e.target.checked })} className="mt-1 h-4 w-4 text-indigo-600" />
              <div>
                <p className="font-medium text-gray-900">Suggested Actions</p>
                <p className="text-xs text-gray-500">Enable suggested actions</p>
              </div>
            </label>
            <label className="flex items-start gap-3 border rounded-lg p-4 cursor-pointer hover:border-indigo-500">
              <input type="checkbox" checked={formData.location_share} onChange={(e) => setFormData({ ...formData, location_share: e.target.checked })} className="mt-1 h-4 w-4 text-indigo-600" />
              <div>
                <p className="font-medium text-gray-900">Location Share</p>
                <p className="text-xs text-gray-500">Enable location share</p>
              </div>
            </label>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between pt-6 mt-8 border-t">
          <button onClick={() => navigate("/analytics")} className="px-6 py-2 rounded-lg text-gray-600 hover:bg-gray-100">
            Cancel
          </button>

          <div className="flex gap-4">
            <button onClick={handleSaveDraft} disabled={loading} className="px-6 py-2 rounded-lg border text-gray-700">
              Save Draft
            </button>
            <button
              onClick={handleNext}
              disabled={loading}
              className="px-8 py-2 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 disabled:bg-indigo-400"
            >
              {loading ? "Saving..." : "Next: Audience"}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
