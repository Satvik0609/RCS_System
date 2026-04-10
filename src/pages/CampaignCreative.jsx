import Stepper from "../components/common/Stepper";
import PageHeader from "../components/common/PageHeader";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import api from "../services/api";

export default function CampaignCreative() {
  const navigate = useNavigate();

  const [dltTemplateId, setDltTemplateId] = useState("");
  const [messageTitle, setMessageTitle] = useState("Grand Diwali Sale! 🪔");
  const [messageBody, setMessageBody] = useState("Get flat 50% OFF on all premium electronics. Limited time offer ending soon.");
  const [actions, setActions] = useState([
    { label: "Shop Now", action_type: "url", payload: "https://acme.com/sale" },
    { label: "Call Support", action_type: "dial", payload: "+919876543210" }
  ]);

  const [mediaPreview, setMediaPreview] = useState(null);
  const [mediaFile, setMediaFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const campaignId = localStorage.getItem('currentCampaignId');

  const campaignDetails = JSON.parse(
    localStorage.getItem("campaignDetails") || "{}"
  );

  const name = campaignDetails.name || null;
  const type = campaignDetails.type || null;
  useEffect(() => {
    if (!campaignId) {
      navigate("/campaign/details");
    }
  }, [campaignId, navigate]);

  const handleMediaUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Only image files allowed");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      alert("Max file size is 10MB");
      return;
    }

    setMediaFile(file);

    const reader = new FileReader();
    reader.onloadend = () => {
      setMediaPreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSaveContent = async () => {
    setLoading(true);
    try {
      if (!campaignId || !name || !type) {
        alert("Campaign details missing. Please complete step 1 again.");
        navigate("/campaign/details");
        return false;
      }
      // 1. Save general text content
      await api.post("/campaigns", {
        id: campaignId,
        message_title: messageTitle,
        message_body: messageBody,
        name,
        type,
        dlt_template_id: dltTemplateId || null
      });

      // 2. Upload media if present
      if (mediaFile) {
        const formData = new FormData();
        formData.append("mediaFile", mediaFile);
        await api.post(`/campaigns/${campaignId}/media`, formData, {
          headers: { "Content-Type": "multipart/form-data" }
        });
      }

      // 3. Save Actions
      await api.post(`/campaigns/${campaignId}/actions`, { actions });

      return true;
    } catch (err) {
      console.error(err);
      alert("Failed to save creative");
      return false;
    } finally {
      setLoading(false);
    }
  };

  const handleNext = async () => {
    const success = await handleSaveContent();
    if (success) {
      navigate("/campaign/schedule");

    }
  };

  return (
    <div className="max-w-[1600px] mx-auto space-y-6">

      <PageHeader
        title="Compose Message"
        subtitle="Create Message"
        breadcrumb={["Campaigns", "RCS", "Create Message"]}
      />

      <Stepper currentStep={3} />

      <div className="flex border rounded-xl overflow-hidden bg-white dark:bg-[#131022]">

        {/* SIDEBAR */}
        <aside className="w-64 border-r p-4 flex flex-col bg-white dark:bg-[#1a1729]">
          <h3 className="text-xs font-bold text-gray-500 mb-3">COMPONENTS</h3>

          <div className="grid grid-cols-2 gap-2">
            {["Text", "Image", "Video", "Carousel"].map((item) => (
              <button key={item} className="p-3 border rounded-lg text-sm hover:border-indigo-600">
                {item}
              </button>
            ))}
          </div>

          <h3 className="text-xs font-bold text-gray-500 mt-6 mb-3">
            INTERACTIVE
          </h3>

          <div className="flex flex-col gap-2">
            {["Dial Action", "Open URL", "View Location", "Calendar"].map((item) => (
              <button key={item} className="p-3 border rounded-lg text-left text-sm hover:border-indigo-600">
                {item}
              </button>
            ))}
          </div>

          <div className="mt-auto text-xs text-blue-600 bg-blue-50 p-3 rounded-lg mt-6">
            Follow TRAI DLT guidelines. Rich cards must be approved.
          </div>
        </aside>

        {/* CENTER */}
        <section className="flex-1 p-6 space-y-6 bg-gray-50 dark:bg-[#131022]">

          {/* CONFIG */}
          <div className="bg-white dark:bg-[#1a1729] border rounded-xl p-6">
            <div className="flex justify-between mb-4">
              <h2 className="font-bold">Configuration</h2>
              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                RCS Enabled
              </span>
            </div>

            <select
              value={dltTemplateId}
              onChange={(e) => setDltTemplateId(e.target.value)}
              className="w-full border rounded-lg px-4 py-2 mb-4"
            >
              <option value="">Select DLT Template</option>
              <option value="1">Diwali Promo Template (1405998744552011)</option>
              <option value="2">OTP Verification (2405998744552011)</option>
            </select>
          </div>

          {/* CARD CONTENT */}
          <div className="bg-white dark:bg-[#1a1729] border rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b">
              <h3 className="font-bold">Card Content</h3>
            </div>

            <div className="p-6 space-y-4">

              {/* MEDIA UPLOAD */}
              <div className="border-2 border-dashed rounded-xl p-6 text-center cursor-pointer hover:bg-gray-50">
                <input
                  type="file"
                  accept="image/*,video/*"
                  onChange={handleMediaUpload}
                  className="hidden"
                  id="mediaUpload"
                />

                <label htmlFor="mediaUpload" className="cursor-pointer block">
                  {mediaPreview ? (
                    <img
                      src={mediaPreview}
                      alt="Preview"
                      className="w-full h-40 object-contain rounded-lg"
                    />
                  ) : (
                    <p className="text-sm text-gray-500">
                      Click to upload or drag & drop media
                    </p>
                  )}
                </label>
              </div>

              <input
                type="text"
                value={messageTitle}
                onChange={(e) => setMessageTitle(e.target.value)}
                placeholder="Message Title"
                className="w-full border rounded-lg px-4 py-2"
              />

              <textarea
                rows={3}
                value={messageBody}
                onChange={(e) => setMessageBody(e.target.value)}
                placeholder="Message Body"
                className="w-full border rounded-lg p-3"
              />
            </div>
          </div>

          {/* ACTIONS */}
          <div className="bg-white dark:bg-[#1a1729] border rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b flex justify-between">
              <h3 className="font-bold">Suggested Actions</h3>
            </div>

            <div className="p-4 space-y-3">
              {actions.map((act, index) => (
                <div key={index} className="flex gap-3">
                  <input
                    value={act.label}
                    onChange={(e) => {
                      const newActions = [...actions];
                      newActions[index].label = e.target.value;
                      setActions(newActions);
                    }}
                    className="w-1/2 border rounded px-3 py-2"
                    placeholder="Label e.g. Shop Now"
                  />
                  <input
                    value={act.payload}
                    onChange={(e) => {
                      const newActions = [...actions];
                      newActions[index].payload = e.target.value;
                      setActions(newActions);
                    }}
                    className="w-1/2 border rounded px-3 py-2"
                    placeholder="URL or Phone Number"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* BUTTONS */}
          <div className="flex justify-between pt-4">
            <button
              onClick={() => navigate("/campaign/recipients")}
              className="px-6 py-2 text-gray-600 hover:bg-gray-100 rounded-lg"
            >
              Back
            </button>

            <div className="flex gap-3">
              <button
                onClick={async () => {
                  if (await handleSaveContent()) alert("Draft saved");
                }}
                disabled={loading}
                className="px-6 py-2 border rounded-lg"
              >
                Save Draft
              </button>
              <button
                onClick={handleNext}
                disabled={loading}
                className="px-6 py-2 bg-indigo-600 text-white rounded-lg"
              >
                {loading ? "Saving..." : "Next: Schedule"}
              </button>
            </div>
          </div>
        </section>

        {/* PHONE PREVIEW */}
        <aside className="w-[420px] bg-[#f1f2f4] flex items-center justify-center p-6">
          <div className="w-[320px] h-[680px] bg-white rounded-[2.5rem] border-[12px] border-[#1f2937] shadow-2xl overflow-hidden flex flex-col">
            <div className="px-4 py-3 border-b flex items-center gap-3">
              <div className="w-8 h-8 bg-indigo-600 text-white flex items-center justify-center rounded-full text-xs">
                U
              </div>
              <div>
                <p className="text-sm font-semibold">Your Brand</p>
              </div>
            </div>

            <div className="flex-1 p-3 space-y-3 text-xs overflow-y-auto w-full">
              <div className="bg-white rounded-xl border shadow overflow-hidden w-full">
                {mediaPreview ? (
                  <img src={mediaPreview} className="w-full h-32 object-cover" />
                ) : (
                  <div className="h-28 bg-gray-300"></div>
                )}

                <div className="p-3">
                  <p className="font-semibold text-sm">{messageTitle || "Title Goes Here"}</p>
                  <p className="text-gray-600 text-xs mt-1 whitespace-pre-wrap">{messageBody || "Message body preview."}</p>
                </div>

                {actions.map((act, i) => (
                  <button key={i} className="w-full border-t py-2 text-indigo-600 text-xs font-medium">
                    {act.label || `Action ${i + 1}`}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>

      </div>
    </div>
  );
}