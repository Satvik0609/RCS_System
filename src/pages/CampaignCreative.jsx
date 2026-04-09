// import Stepper from "../components/common/Stepper";
// import PageHeader from "../components/common/PageHeader";
// import { useNavigate } from "react-router-dom";

// export default function CampaignCreative() {
//   const navigate = useNavigate();

//   return (
//     <div className="max-w-6xl mx-auto space-y-8">

//       {/* Page Header */}
//       <PageHeader
//         title="Compose Message"
//         subtitle="Create the message content for your RCS campaign."
//         breadcrumb={["Campaigns", "Creative"]}
//       />

//       {/* Stepper */}
//       <Stepper currentStep={3} />

//       {/* Main Card */}
//       <div className="bg-white dark:bg-[#1a1625] border border-gray-200 dark:border-[#2a2a35] rounded-xl p-8 shadow-sm space-y-8">

//         {/* Message Content */}
//         <div>
//           <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
//             Message Text <span className="text-red-500">*</span>
//           </label>
//           <textarea
//             rows={4}
//             placeholder="Enter your campaign message..."
//             className="mt-1 w-full rounded-lg border border-gray-300 dark:border-[#2a2a35] bg-white dark:bg-[#131022] px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-600"
//           />
//           <p className="text-xs text-gray-500 mt-1">
//             Keep the message short and engaging.
//           </p>
//         </div>

//         {/* Rich Features */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//           {["Rich Card", "Suggested Actions", "Location Share"].map((feature) => (
//             <label
//               key={feature}
//               className="flex items-center gap-3 border border-gray-200 dark:border-[#2a2a35] rounded-lg p-4 cursor-pointer hover:border-indigo-600"
//             >
//               <input type="checkbox" className="h-4 w-4 text-indigo-600" />
//               <span className="text-sm font-medium text-gray-900 dark:text-white">
//                 {feature}
//               </span>
//             </label>
//           ))}
//         </div>

//         {/* Preview */}
//         <div className="bg-gray-50 dark:bg-[#131022] border border-gray-200 dark:border-[#2a2a35] rounded-xl p-4">
//           <p className="text-sm font-medium text-gray-900 dark:text-white mb-1">
//             Preview
//           </p>
//           <p className="text-sm text-gray-600 dark:text-gray-400">
//             🎉 Diwali Mega Sale is Live! Get up to 50% OFF on electronics and fashion.
//           </p>
//         </div>

//         {/* Action Buttons */}
//         <div className="flex justify-between pt-6 border-t border-gray-200 dark:border-[#2a2a35]">
//           <button
//             onClick={() => navigate("/campaign/recipients")}
//             className="px-6 py-2 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-[#2a2a35]"
//           >
//             Back
//           </button>

//           <div className="flex gap-4">
//             <button className="px-6 py-2 rounded-lg border border-gray-300 dark:border-[#2a2a35] text-gray-700 dark:text-gray-300">
//               Save Draft
//             </button>
//             <button
//               onClick={() => navigate("/campaign/schedule")}
//               className="px-8 py-2 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700"
//             >
//               Next: Schedule
//             </button>
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// }










// import Stepper from "../components/common/Stepper";
// import PageHeader from "../components/common/PageHeader";
// import { useNavigate } from "react-router-dom";

// export default function CampaignCreative() {
//   const navigate = useNavigate();

//   return (
//     <div className="max-w-[1600px] mx-auto space-y-6">

//       {/* Header */}
//       <PageHeader
//         title="Diwali Offer Campaign"
//         subtitle="Create Message"
//         breadcrumb={["Campaigns", "RCS", "Create Message"]}
//       />

//       <Stepper currentStep={3} />

//       {/* MAIN LAYOUT */}
//       <div className="flex border rounded-xl overflow-hidden">

//         {/* LEFT SIDEBAR */}
//         <aside className="w-64 bg-white dark:bg-[#1a1729] border-r p-4 flex flex-col">
//           <h3 className="text-xs font-bold mb-3 text-gray-500">COMPONENTS</h3>

//           <div className="grid grid-cols-2 gap-2">
//             {["Text", "Image", "Video", "Carousel"].map((item) => (
//               <button key={item} className="p-3 border rounded-lg text-sm">
//                 {item}
//               </button>
//             ))}
//           </div>

//           <h3 className="text-xs font-bold mt-6 mb-3 text-gray-500">
//             INTERACTIVE
//           </h3>

//           <div className="flex flex-col gap-2">
//             {["Dial Action", "Open URL", "View Location", "Calendar"].map(
//               (item) => (
//                 <button key={item} className="p-3 border rounded-lg text-left text-sm">
//                   {item}
//                 </button>
//               )
//             )}
//           </div>

//           <div className="mt-auto text-xs text-blue-600 bg-blue-50 p-3 rounded-lg mt-6">
//             Follow TRAI DLT guidelines. Rich cards must be approved.
//           </div>
//         </aside>

//         {/* CENTER */}
//         <section className="flex-1 bg-gray-50 dark:bg-[#131022] p-6 overflow-y-auto space-y-6">

//           {/* CONFIGURATION */}
//           <div className="bg-white dark:bg-[#1a1729] rounded-xl border p-6">
//             <div className="flex justify-between mb-4">
//               <h2 className="font-bold">Configuration</h2>
//               <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
//                 RCS Enabled
//               </span>
//             </div>

//             <input
//               type="text"
//               placeholder="DLT Template ID (TRAI)"
//               className="w-full border rounded-lg px-4 py-2 mb-4 dark:bg-[#2d2a3b]"
//             />

//             <div className="flex gap-3">
//               <button className="flex-1 border-2 border-indigo-600 bg-indigo-50 p-3 rounded-lg">
//                 Rich Card
//               </button>
//               <button className="flex-1 border p-3 rounded-lg">
//                 Carousel
//               </button>
//             </div>
//           </div>

//           {/* CARD CONTENT */}
//           <div className="bg-white dark:bg-[#1a1729] rounded-xl border">

//             <div className="px-6 py-4 border-b flex justify-between">
//               <h3 className="font-bold">Card Content</h3>
//             </div>

//             <div className="p-6 space-y-4">

//               {/* Upload */}
//               <div className="border-2 border-dashed rounded-xl p-6 text-center">
//                 Click to upload or drag & drop
//               </div>

//               {/* Title */}
//               <input
//                 type="text"
//                 defaultValue="Grand Diwali Sale! 🪔"
//                 className="w-full border rounded-lg px-4 py-2"
//               />

//               {/* Description */}
//               <textarea
//                 rows={3}
//                 defaultValue="Get flat 50% OFF on all premium electronics."
//                 className="w-full border rounded-lg p-3"
//               />
//             </div>
//           </div>

//           {/* ACTIONS */}
//           <div className="bg-white dark:bg-[#1a1729] rounded-xl border">
//             <div className="px-6 py-4 border-b flex justify-between">
//               <h3 className="font-bold">Suggested Actions</h3>
//               <button className="text-xs text-indigo-600 font-semibold">
//                 Add Action
//               </button>
//             </div>

//             <div className="p-4 space-y-3">

//               <div className="flex gap-3">
//                 <input
//                   type="text"
//                   defaultValue="Shop Now"
//                   className="w-1/2 border rounded px-3 py-2"
//                 />
//                 <input
//                   type="text"
//                   defaultValue="https://acme.com/sale"
//                   className="w-1/2 border rounded px-3 py-2"
//                 />
//               </div>

//               <div className="flex gap-3">
//                 <input
//                   type="text"
//                   defaultValue="Call Support"
//                   className="w-1/2 border rounded px-3 py-2"
//                 />
//                 <input
//                   type="text"
//                   defaultValue="+919876543210"
//                   className="w-1/2 border rounded px-3 py-2"
//                 />
//               </div>

//             </div>
//           </div>

//           {/* BUTTONS */}
//           <div className="flex justify-between pt-4">
//             <button
//               onClick={() => navigate("/campaign/recipients")}
//               className="px-6 py-2 text-gray-600 hover:bg-gray-100 rounded-lg"
//             >
//               Back
//             </button>

//             <div className="flex gap-3">
//               <button className="px-6 py-2 border rounded-lg">
//                 Save Draft
//               </button>
//               <button
//                 onClick={() => navigate("/campaign/schedule")}
//                 className="px-6 py-2 bg-indigo-600 text-white rounded-lg"
//               >
//                 Next: Schedule
//               </button>
//             </div>
//           </div>
//         </section>

//         {/* RIGHT PREVIEW */}
//         <aside className="w-[380px] bg-[#f1f2f4] dark:bg-[#110e1c] border-l flex items-center justify-center p-6">

//           <div className="w-[300px] bg-white dark:bg-black rounded-2xl p-4 shadow-lg">

//             <p className="text-xs text-center text-gray-400 mb-2">
//               Today, 9:41 AM
//             </p>

//             <div className="bg-gray-100 p-2 rounded-lg text-xs mb-3">
//               Hi there! Check out our latest Diwali deals curated just for you.
//             </div>

//             <div className="bg-white rounded-lg shadow border overflow-hidden">

//               <div className="h-28 bg-gray-300"></div>

//               <div className="p-3">
//                 <h4 className="text-sm font-bold">
//                   Grand Diwali Sale! 🪔
//                 </h4>
//                 <p className="text-xs text-gray-600">
//                   Get flat 50% OFF on all premium electronics.
//                 </p>
//               </div>

//               <button className="w-full border-t py-2 text-xs text-indigo-600">
//                 Shop Now
//               </button>
//               <button className="w-full border-t py-2 text-xs text-indigo-600">
//                 Call Support
//               </button>
//             </div>

//           </div>
//         </aside>

//       </div>
//     </div>
//   );
// }












// import Stepper from "../components/common/Stepper";
// import PageHeader from "../components/common/PageHeader";
// import { useNavigate } from "react-router-dom";

// export default function CampaignCreative() {
//   const navigate = useNavigate();

//   return (
//     <div className="max-w-[1600px] mx-auto space-y-6">

//       <PageHeader
//         title="Diwali Offer Campaign"
//         subtitle="Create Message"
//         breadcrumb={["Campaigns", "RCS", "Create Message"]}
//       />

//       <Stepper currentStep={3} />

//       <div className="flex border rounded-xl overflow-hidden bg-white dark:bg-[#131022]">

//         {/* SIDEBAR */}
//         <aside className="w-64 border-r p-4 flex flex-col bg-white dark:bg-[#1a1729]">
//           <h3 className="text-xs font-bold text-gray-500 mb-3">COMPONENTS</h3>

//           <div className="grid grid-cols-2 gap-2">
//             {["Text", "Image", "Video", "Carousel"].map((item) => (
//               <button key={item} className="p-3 border rounded-lg text-sm hover:border-indigo-600">
//                 {item}
//               </button>
//             ))}
//           </div>

//           <h3 className="text-xs font-bold text-gray-500 mt-6 mb-3">
//             INTERACTIVE
//           </h3>

//           <div className="flex flex-col gap-2">
//             {["Dial Action", "Open URL", "View Location", "Calendar"].map((item) => (
//               <button key={item} className="p-3 border rounded-lg text-left text-sm hover:border-indigo-600">
//                 {item}
//               </button>
//             ))}
//           </div>

//           <div className="mt-auto text-xs text-blue-600 bg-blue-50 p-3 rounded-lg mt-6">
//             Follow TRAI DLT guidelines. Rich cards must be approved.
//           </div>
//         </aside>

//         {/* CENTER */}
//         <section className="flex-1 p-6 space-y-6 bg-gray-50 dark:bg-[#131022]">

//           {/* CONFIG */}
//           <div className="bg-white dark:bg-[#1a1729] border rounded-xl p-6">
//             <div className="flex justify-between mb-4">
//               <h2 className="font-bold">Configuration</h2>
//               <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
//                 RCS Enabled
//               </span>
//             </div>

//             <input
//               type="text"
//               placeholder="DLT Template ID (TRAI)"
//               className="w-full border rounded-lg px-4 py-2 mb-4 dark:bg-[#2d2a3b]"
//             />

//             <div className="flex gap-3">
//               <button className="flex-1 border-2 border-indigo-600 bg-indigo-50 p-3 rounded-lg">
//                 Rich Card
//               </button>
//               <button className="flex-1 border p-3 rounded-lg">
//                 Carousel
//               </button>
//             </div>
//           </div>

//           {/* CARD CONTENT */}
//           <div className="bg-white dark:bg-[#1a1729] border rounded-xl overflow-hidden">
//             <div className="px-6 py-4 border-b">
//               <h3 className="font-bold">Card Content</h3>
//             </div>

//             <div className="p-6 space-y-4">
//               <div className="border-2 border-dashed rounded-xl p-6 text-center text-sm text-gray-500">
//                 Click to upload or drag & drop
//               </div>

//               <input
//                 type="text"
//                 defaultValue="Grand Diwali Sale! 🪔"
//                 className="w-full border rounded-lg px-4 py-2"
//               />

//               <textarea
//                 rows={3}
//                 defaultValue="Get flat 50% OFF on all premium electronics. Limited time offer ending soon."
//                 className="w-full border rounded-lg p-3"
//               />
//             </div>
//           </div>

//           {/* ACTIONS */}
//           <div className="bg-white dark:bg-[#1a1729] border rounded-xl overflow-hidden">
//             <div className="px-6 py-4 border-b flex justify-between">
//               <h3 className="font-bold">Suggested Actions</h3>
//               <button className="text-xs text-indigo-600">Add Action</button>
//             </div>

//             <div className="p-4 space-y-3">
//               <div className="flex gap-3">
//                 <input
//                   defaultValue="Shop Now"
//                   className="w-1/2 border rounded px-3 py-2"
//                 />
//                 <input
//                   defaultValue="https://acme.com/sale"
//                   className="w-1/2 border rounded px-3 py-2"
//                 />
//               </div>

//               <div className="flex gap-3">
//                 <input
//                   defaultValue="Call Support"
//                   className="w-1/2 border rounded px-3 py-2"
//                 />
//                 <input
//                   defaultValue="+919876543210"
//                   className="w-1/2 border rounded px-3 py-2"
//                 />
//               </div>
//             </div>
//           </div>

//           {/* BUTTONS */}
//           <div className="flex justify-between pt-4">
//             <button
//               onClick={() => navigate("/campaign/recipients")}
//               className="px-6 py-2 text-gray-600 hover:bg-gray-100 rounded-lg"
//             >
//               Back
//             </button>

//             <div className="flex gap-3">
//               <button className="px-6 py-2 border rounded-lg">
//                 Save Draft
//               </button>
//               <button
//                 onClick={() => navigate("/campaign/schedule")}
//                 className="px-6 py-2 bg-indigo-600 text-white rounded-lg"
//               >
//                 Next: Schedule
//               </button>
//             </div>
//           </div>
//         </section>

//         {/* RIGHT PHONE PREVIEW */}
//         <aside className="w-[420px] bg-[#f1f2f4] flex items-center justify-center p-6">

//           <div className="w-[320px] h-[680px] bg-white dark:bg-black rounded-[2.5rem] border-[12px] border-[#1f2937] shadow-2xl overflow-hidden flex flex-col">

//             {/* Status Bar */}
//             <div className="h-6 px-5 flex justify-between text-[10px]">
//               <span>9:41</span>
//               <span>📶 🔋</span>
//             </div>

//             {/* Header */}
//             <div className="px-4 py-3 border-b flex items-center gap-3">
//               <div className="w-8 h-8 bg-indigo-600 text-white flex items-center justify-center rounded-full text-xs">
//                 AC
//               </div>
//               <div>
//                 <p className="text-sm font-semibold">Acme Corp</p>
//                 <p className="text-[10px] text-gray-500">Verified Business</p>
//               </div>
//             </div>

//             {/* Chat */}
//             <div className="flex-1 p-3 space-y-3 text-xs overflow-y-auto">

//               <div className="text-center text-gray-400">
//                 Today, 9:41 AM
//               </div>

//               <div className="bg-gray-100 p-2 rounded-lg w-fit">
//                 Hi there! Check out our latest Diwali deals curated just for you.
//               </div>

//               {/* CARD */}
//               <div className="bg-white rounded-xl border shadow overflow-hidden max-w-[90%]">

//                 <div className="h-28 bg-gray-300"></div>

//                 <div className="p-3">
//                   <p className="font-semibold text-sm">
//                     Grand Diwali Sale! 🪔
//                   </p>
//                   <p className="text-gray-600 text-xs">
//                     Get flat 50% OFF on all premium electronics.
//                   </p>
//                 </div>

//                 <button className="w-full border-t py-2 text-indigo-600 text-xs">
//                   Shop Now
//                 </button>

//                 <button className="w-full border-t py-2 text-indigo-600 text-xs">
//                   Call Support
//                 </button>
//               </div>

//               <div className="text-right text-[10px] text-gray-400">
//                 Delivered
//               </div>

//             </div>

//             {/* Input */}
//             <div className="p-2 border-t flex items-center gap-2 text-xs">
//               <div className="flex-1 bg-gray-100 rounded-full px-3 py-1">
//                 Chat with Acme Corp...
//               </div>
//             </div>

//           </div>
//         </aside>

//       </div>
//     </div>
//   );
// }













import Stepper from "../components/common/Stepper";
import PageHeader from "../components/common/PageHeader";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function CampaignCreative() {
  const navigate = useNavigate();

  // ✅ MEDIA STATE
  const [mediaPreview, setMediaPreview] = useState(null);

  // ✅ HANDLE UPLOAD
  const handleMediaUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Only image files allowed");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Max file size is 2MB");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setMediaPreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="max-w-[1600px] mx-auto space-y-6">

      {/* HEADER */}
      <PageHeader
        title="Diwali Offer Campaign"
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

            <input
              type="text"
              placeholder="DLT Template ID (TRAI)"
              className="w-full border rounded-lg px-4 py-2 mb-4 dark:bg-[#2d2a3b]"
            />

            <div className="flex gap-3">
              <button className="flex-1 border-2 border-indigo-600 bg-indigo-50 p-3 rounded-lg">
                Rich Card
              </button>
              <button className="flex-1 border p-3 rounded-lg">
                Carousel
              </button>
            </div>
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
                  accept="image/*"
                  onChange={handleMediaUpload}
                  className="hidden"
                  id="mediaUpload"
                />

                <label htmlFor="mediaUpload" className="cursor-pointer block">
                  {mediaPreview ? (
                    <img
                      src={mediaPreview}
                      alt="Preview"
                      className="w-full h-40 object-cover rounded-lg"
                    />
                  ) : (
                    <p className="text-sm text-gray-500">
                      Click to upload or drag & drop
                    </p>
                  )}
                </label>
              </div>

              {/* TITLE */}
              <input
                type="text"
                defaultValue="Grand Diwali Sale! 🪔"
                className="w-full border rounded-lg px-4 py-2"
              />

              {/* DESCRIPTION */}
              <textarea
                rows={3}
                defaultValue="Get flat 50% OFF on all premium electronics. Limited time offer ending soon."
                className="w-full border rounded-lg p-3"
              />
            </div>
          </div>

          {/* ACTIONS */}
          <div className="bg-white dark:bg-[#1a1729] border rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b flex justify-between">
              <h3 className="font-bold">Suggested Actions</h3>
              <button className="text-xs text-indigo-600">Add Action</button>
            </div>

            <div className="p-4 space-y-3">
              <div className="flex gap-3">
                <input
                  defaultValue="Shop Now"
                  className="w-1/2 border rounded px-3 py-2"
                />
                <input
                  defaultValue="https://acme.com/sale"
                  className="w-1/2 border rounded px-3 py-2"
                />
              </div>

              <div className="flex gap-3">
                <input
                  defaultValue="Call Support"
                  className="w-1/2 border rounded px-3 py-2"
                />
                <input
                  defaultValue="+919876543210"
                  className="w-1/2 border rounded px-3 py-2"
                />
              </div>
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
              <button className="px-6 py-2 border rounded-lg">
                Save Draft
              </button>
              <button
                onClick={() => navigate("/campaign/schedule")}
                className="px-6 py-2 bg-indigo-600 text-white rounded-lg"
              >
                Next: Schedule
              </button>
            </div>
          </div>
        </section>

        {/* PHONE PREVIEW */}
        <aside className="w-[420px] bg-[#f1f2f4] flex items-center justify-center p-6">

          <div className="w-[320px] h-[680px] bg-white dark:bg-black rounded-[2.5rem] border-[12px] border-[#1f2937] shadow-2xl overflow-hidden flex flex-col">

            {/* Status */}
            <div className="h-6 px-5 flex justify-between text-[10px]">
              <span>9:41</span>
              <span>📶 🔋</span>
            </div>

            {/* Header */}
            <div className="px-4 py-3 border-b flex items-center gap-3">
              <div className="w-8 h-8 bg-indigo-600 text-white flex items-center justify-center rounded-full text-xs">
                AC
              </div>
              <div>
                <p className="text-sm font-semibold">Acme Corp</p>
                <p className="text-[10px] text-gray-500">Verified Business</p>
              </div>
            </div>

            {/* Chat */}
            <div className="flex-1 p-3 space-y-3 text-xs overflow-y-auto">

              <div className="text-center text-gray-400">
                Today, 9:41 AM
              </div>

              <div className="bg-gray-100 p-2 rounded-lg w-fit">
                Hi there! Check out our latest Diwali deals curated just for you.
              </div>

              {/* CARD */}
              <div className="bg-white rounded-xl border shadow overflow-hidden max-w-[90%]">

                {/* 🔥 IMAGE HERE */}
                {mediaPreview ? (
                  <img
                    src={mediaPreview}
                    alt="Card"
                    className="w-full h-28 object-cover"
                  />
                ) : (
                  <div className="h-28 bg-gray-300"></div>
                )}

                <div className="p-3">
                  <p className="font-semibold text-sm">
                    Grand Diwali Sale! 🪔
                  </p>
                  <p className="text-gray-600 text-xs">
                    Get flat 50% OFF on all premium electronics.
                  </p>
                </div>

                <button className="w-full border-t py-2 text-indigo-600 text-xs">
                  Shop Now
                </button>

                <button className="w-full border-t py-2 text-indigo-600 text-xs">
                  Call Support
                </button>
              </div>

              <div className="text-right text-[10px] text-gray-400">
                Delivered
              </div>

            </div>

            {/* Input */}
            <div className="p-2 border-t text-xs text-gray-400">
              Chat with Acme Corp...
            </div>

          </div>
        </aside>

      </div>
    </div>
  );
}