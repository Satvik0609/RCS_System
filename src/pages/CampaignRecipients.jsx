import Stepper from "../components/common/Stepper";
import { useNavigate } from "react-router-dom";
import { useRef, useState } from "react";
import api from "../services/api";

export default function CampaignRecipients() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const [summary, setSummary] = useState(null);

  // Retrieve campaignId from local storage
  const campaignId = localStorage.getItem('currentCampaignId');

  const handleBrowseClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
    setSummary(null); // reset previous summary
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      alert("Please select a CSV file first");
      return;
    }
    
    if (!campaignId) {
      alert("No active campaign draft found. Please start from details.");
      return navigate("/campaign/details");
    }

    const formData = new FormData();
    formData.append("csvFile", selectedFile); // match the multer field name
    formData.append("campaignId", campaignId);

    try {
      setUploading(true);

      const response = await api.post(
        "/recipients/upload",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      setSummary({
        total: response.data.totalCount,
        valid: response.data.validCount,
        invalid: response.data.invalidCount
      });

      alert("Recipients uploaded successfully");
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Failed to upload recipients");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Select Recipients
        </h1>
        <p className="text-gray-500 mt-1">
          Upload or select an audience for this campaign.
        </p>
      </div>

      <Stepper currentStep={2} />

      <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm">
        <div>
          <h2 className="text-lg font-semibold flex items-center gap-2 text-gray-900 mb-4">
            <span className="material-symbols-outlined text-indigo-600 text-[20px]">
              upload_file
            </span>
            Upload Contact File
          </h2>

          <div className="border-2 border-dashed rounded-xl p-10 text-center bg-gray-50">
            <p className="text-sm text-gray-600 mb-2">
              Drag & drop CSV/XLSX file here
            </p>
            <p className="text-xs text-gray-400 mb-4">
              Must contain mobile numbers with country code. Header should be 'phone'
            </p>

            <input
              type="file"
              accept=".csv"
              ref={fileInputRef}
              onChange={handleFileChange}
              className="hidden"
            />

            <button
              onClick={handleBrowseClick}
              className="px-5 py-2 text-sm bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
            >
              Browse File
            </button>

            {selectedFile && (
              <p className="text-xs text-gray-600 mt-3">
                Selected file: <strong>{selectedFile.name}</strong>
              </p>
            )}

            {selectedFile && (
              <button
                onClick={handleUpload}
                disabled={uploading}
                className="mt-4 px-5 py-2 text-sm border rounded-lg bg-white hover:bg-gray-100"
              >
                {uploading ? "Uploading..." : "Upload File"}
              </button>
            )}

            <p className="text-xs text-gray-500 mt-2">
              Supported formats: CSV · Max size 10MB
            </p>
          </div>
        </div>

        {summary && (
          <div className="mt-6 bg-gray-50 border rounded-xl p-6">
            <h3 className="font-semibold mb-4 text-gray-900">
              File Analysis (Ready)
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
              <div>
                <p className="text-gray-500">Total Records</p>
                <p className="text-xl font-bold text-gray-900">
                  {summary.total}
                </p>
              </div>

              <div>
                <p className="text-gray-500">Valid</p>
                <p className="text-xl font-bold text-green-600">
                  {summary.valid}
                </p>
              </div>

              <div>
                <p className="text-gray-500">Invalid Format</p>
                <p className="text-xl font-bold text-red-600">
                  {summary.invalid}
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-between pt-6 mt-8 border-t">
          <button
            onClick={() => navigate("/campaign/details")}
            className="text-sm text-gray-600 hover:underline"
          >
            Back
          </button>

          <div className="space-x-3">
            <button 
              onClick={() => navigate("/campaign/creative")}
              className="px-5 py-2 bg-indigo-600 text-white rounded-lg text-sm hover:bg-indigo-700"
            >
              Next: Creative
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
