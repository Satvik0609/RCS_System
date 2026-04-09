// import Stepper from "../components/common/Stepper";
// import { useNavigate } from "react-router-dom";
// import { useRef, useState } from "react";
// import axios from "axios";

// export default function CampaignRecipients() {
//   const navigate = useNavigate();
//   const fileInputRef = useRef(null);


//   const [selectedFile, setSelectedFile] = useState(null);
//   const [uploading, setUploading] = useState(false);

//   // TEMP campaignId (later from route / context)
//   const campaignId = 1;

//   const handleBrowseClick = () => {
//     fileInputRef.current.click();
//   };

//   const handleFileChange = (e) => {
//     setSelectedFile(e.target.files[0]);
//   };

//   const handleUpload = async () => {
//     if (!selectedFile) {
//       alert("Please select a CSV file first");
//       return;
//     }

//     const formData = new FormData();
//     formData.append("file", selectedFile);
//     formData.append("campaignId", campaignId);

//     try {
//       setUploading(true);

//       await axios.post(
//         "http://localhost:5000/api/recipients/upload",
//         formData,
//         {
//           headers: { "Content-Type": "multipart/form-data" },
//         }
//       );

//       alert("Recipients uploaded successfully");
//     } catch (error) {
//       console.error(error);
//       alert("Failed to upload recipients");
//     } finally {
//       setUploading(false);
//     }
//   };

//   return (
//     <div className="max-w-6xl mx-auto space-y-8">
//       {/* Page Header */}
//       <div>
//         <h1 className="text-3xl font-bold text-gray-900">
//           Select Recipients
//         </h1>
//         <p className="text-gray-500 mt-1">
//           Upload or select an audience for this campaign.
//         </p>
//       </div>

//       {/* Stepper */}
//       <Stepper currentStep={2} />

//       {/* Main Card */}
//       <div className="bg-white dark:bg-[#1a1625] border border-gray-200 dark:border-[#2a2a35] rounded-xl p-8 shadow-sm">

//         {/* Upload Section */}
//         <div>
//           <h2 className="text-lg font-semibold flex items-center gap-2 text-gray-900 dark:text-white mb-4">
//             <span className="material-symbols-outlined text-indigo-600 text-[20px]">
//               upload_file
//             </span>
//             Upload Contact File
//           </h2>

//           <div className="border-2 border-dashed rounded-xl p-10 text-center bg-gray-50">
//             <p className="text-sm text-gray-600 mb-2">
//               Drag & drop CSV/XLSX file here
//             </p>
//             <p className="text-xs text-gray-400 mb-4">
//               Must contain mobile numbers with country code
//             </p>

//             {/* Hidden file input */}
//             <input
//               type="file"
//               accept=".csv"
//               ref={fileInputRef}
//               onChange={handleFileChange}
//               className="hidden"
//             />

//             {/* Browse Button (UNCHANGED visually) */}
//             <button
//               onClick={handleBrowseClick}
//               className="px-5 py-2 text-sm bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
//             >
//               Browse File
//             </button>

//             {/* File name */}
//             {selectedFile && (
//               <p className="text-xs text-gray-600 mt-3">
//                 Selected file: <strong>{selectedFile.name}</strong>
//               </p>
//             )}

//             {/* Upload Button */}
//             {selectedFile && (
//               <button
//                 onClick={handleUpload}
//                 disabled={uploading}
//                 className="mt-4 px-5 py-2 text-sm border rounded-lg bg-white hover:bg-gray-100"
//               >
//                 {uploading ? "Uploading..." : "Upload File"}
//               </button>
//             )}

//             <p className="text-xs text-gray-500 mt-2">
//               Supported formats: CSV, XLSX · Max size 25MB
//             </p>
//           </div>
//         </div>

//         {/* Filters (UNCHANGED) */}
//         <div>
//           <h2 className="text-lg font-semibold text-gray-900 mb-4">
//             Filter Audience
//           </h2>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div>
//               <label className="text-sm font-medium text-gray-700">
//                 Device Type
//               </label>
//               <select className="mt-1 w-full border rounded-lg px-3 py-2">
//                 <option>All Devices</option>
//                 <option>Android Only</option>
//                 <option>iOS Only</option>
//               </select>
//             </div>

//             <div>
//               <label className="text-sm font-medium text-gray-700">
//                 Region
//               </label>
//               <select className="mt-1 w-full border rounded-lg px-3 py-2">
//                 <option>All Regions</option>
//                 <option>North India</option>
//                 <option>South India</option>
//               </select>
//             </div>
//           </div>
//         </div>

//         {/* Footer Actions (UNCHANGED) */}
//         <div className="flex justify-between pt-6 border-t">
//           <button
//             onClick={() => navigate("/campaign/details")}
//             className="text-sm text-gray-600 hover:underline"
//           >
//             Back
//           </button>

//           <div className="space-x-3">
//             <button className="px-4 py-2 border rounded-lg text-sm">
//               Save Draft
//             </button>
//             <button
//               onClick={() => navigate("/campaign/creative")}
//               className="px-5 py-2 bg-indigo-600 text-white rounded-lg text-sm hover:bg-indigo-700"
//             >
//               Next: Creative
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// above is working


import Stepper from "../components/common/Stepper";
import { useNavigate } from "react-router-dom";
import { useRef, useState } from "react";
import axios from "axios";

export default function CampaignRecipients() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  // ✅ NEW: summary state (added)
  const [summary, setSummary] = useState(null);

  // TEMP campaignId (later from route / context)
  const campaignId = 1;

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

    const formData = new FormData();
    formData.append("file", selectedFile);
    formData.append("campaignId", campaignId);

    try {
      setUploading(true);

      // ✅ UPDATED: capture response
      const response = await axios.post(
        "http://localhost:5000/api/recipients/upload",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      // ✅ NEW: store backend summary
      setSummary(response.data);

      alert("Recipients uploaded successfully");
    } catch (error) {
      console.error(error);
      alert("Failed to upload recipients");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Select Recipients
        </h1>
        <p className="text-gray-500 mt-1">
          Upload or select an audience for this campaign.
        </p>
      </div>

      {/* Stepper */}
      <Stepper currentStep={2} />

      {/* Main Card */}
      <div className="bg-white dark:bg-[#1a1625] border border-gray-200 dark:border-[#2a2a35] rounded-xl p-8 shadow-sm">

        {/* Upload Section */}
        <div>
          <h2 className="text-lg font-semibold flex items-center gap-2 text-gray-900 dark:text-white mb-4">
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
              Must contain mobile numbers with country code
            </p>

            {/* Hidden file input */}
            <input
              type="file"
              accept=".csv"
              ref={fileInputRef}
              onChange={handleFileChange}
              className="hidden"
            />

            {/* Browse Button */}
            <button
              onClick={handleBrowseClick}
              className="px-5 py-2 text-sm bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
            >
              Browse File
            </button>

            {/* File name */}
            {selectedFile && (
              <p className="text-xs text-gray-600 mt-3">
                Selected file: <strong>{selectedFile.name}</strong>
              </p>
            )}

            {/* Upload Button */}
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
              Supported formats: CSV, XLSX · Max size 25MB
            </p>
          </div>
        </div>

        {/* ✅ NEW: File Analysis Section */}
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

        {/* Filters (UNCHANGED) */}
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Filter Audience
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm font-medium text-gray-700">
                Device Type
              </label>
              <select className="mt-1 w-full border rounded-lg px-3 py-2">
                <option>All Devices</option>
                <option>Android Only</option>
                <option>iOS Only</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700">
                Region
              </label>
              <select className="mt-1 w-full border rounded-lg px-3 py-2">
                <option>All Regions</option>
                <option>North India</option>
                <option>South India</option>
              </select>
            </div>
          </div>
        </div>

        {/* Footer Actions (UNCHANGED) */}
        <div className="flex justify-between pt-6 border-t">
          <button
            onClick={() => navigate("/campaign/details")}
            className="text-sm text-gray-600 hover:underline"
          >
            Back
          </button>

          <div className="space-x-3">
            <button className="px-4 py-2 border rounded-lg text-sm">
              Save Draft
            </button>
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
