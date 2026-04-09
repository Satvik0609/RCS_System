// import Stepper from "../components/common/Stepper";
// import { useNavigate } from "react-router-dom";

// export default function CampaignReview() {
//   const navigate = useNavigate();

//   return (
//     <div className="max-w-7xl mx-auto space-y-8">
//       {/* Page Header */}
//       <div>
//         <p className="text-sm text-gray-500 mb-1">
//           Campaigns <span className="mx-1">›</span> Create New
//         </p>
//         <h1 className="text-3xl font-bold text-gray-900">
//           Review & Confirm
//         </h1>
//         <p className="text-gray-500 mt-1">
//           Verify all details before launching your RCS campaign.
//         </p>
//       </div>

//       {/* Stepper */}
//       <Stepper currentStep={5} />

//       {/* Main Layout */}
//       <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
//         {/* LEFT COLUMN */}
//         <div className="lg:col-span-8 space-y-6">
//           {/* Campaign Summary */}
//           <div className="bg-white border rounded-xl p-6 shadow-sm">
//             <h2 className="text-lg font-semibold text-gray-900 mb-4">
//               Campaign Details
//             </h2>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div>
//                 <p className="text-xs uppercase text-gray-500">
//                   Campaign Name
//                 </p>
//                 <p className="font-medium text-gray-900">
//                   Diwali Promotional Campaign
//                 </p>
//               </div>

//               <div>
//                 <p className="text-xs uppercase text-gray-500">
//                   Campaign Type
//                 </p>
//                 <span className="inline-flex px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-700">
//                   Promotional
//                 </span>
//               </div>

//               <div>
//                 <p className="text-xs uppercase text-gray-500">
//                   Audience Size
//                 </p>
//                 <p className="font-medium text-gray-900">
//                   12,450 recipients
//                 </p>
//               </div>

//               <div>
//                 <p className="text-xs uppercase text-gray-500">
//                   Schedule
//                 </p>
//                 <p className="font-medium text-gray-900">
//                   Oct 24, 2024 · 10:00 AM
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* Compliance Alert */}
//           <div className="flex gap-3 items-start bg-green-50 border border-green-200 rounded-lg p-4">
//             <span className="material-symbols-outlined text-green-600 mt-0.5">
//               verified_user
//             </span>
//             <p className="text-sm text-green-800">
//               All DLT templates are verified and sender headers are approved.
//               No compliance issues detected.
//             </p>
//           </div>

//           {/* Confirmation */}
//           <div className="flex items-start gap-3 bg-white border rounded-lg p-4">
//             <input type="checkbox" className="mt-1" />
//             <p className="text-sm text-gray-700">
//               I confirm that this campaign complies with all TRAI DLT
//               regulations and company policies.
//             </p>
//           </div>

//           {/* Action Buttons */}
//           <div className="flex justify-between pt-6 border-t">
//             <button
//               onClick={() => navigate("/campaign/schedule")}
//               className="px-6 py-2 rounded-lg border text-gray-700 hover:bg-gray-50"
//             >
//               Back
//             </button>

//             <button
//               onClick={() => alert("Campaign Launched (UI only)")}
//               className="px-8 py-2 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700"
//             >
//               Launch Campaign
//             </button>
//           </div>
//         </div>

//         {/* RIGHT COLUMN */}
//         <div className="lg:col-span-4 space-y-6">
//           {/* Cost Summary */}
//           <div className="bg-white border rounded-xl p-6 shadow-sm sticky top-24">
//             <h3 className="text-lg font-semibold text-gray-900 mb-4">
//               Estimated Cost
//             </h3>

//             <div className="space-y-3 text-sm">
//               <div className="flex justify-between">
//                 <span className="text-gray-500">RCS Messages</span>
//                 <span className="font-medium">₹4,357.50</span>
//               </div>

//               <div className="flex justify-between">
//                 <span className="text-gray-500">Platform Fee</span>
//                 <span className="font-medium">₹0.00</span>
//               </div>

//               <div className="border-t pt-3 flex justify-between font-semibold">
//                 <span>Total</span>
//                 <span>₹4,357.50</span>
//               </div>
//             </div>

//             <div className="mt-4 bg-amber-50 border border-amber-200 rounded-lg p-3 text-sm text-amber-800">
//               Ensure your wallet has sufficient balance before launch.
//             </div>
//           </div>

//           {/* Message Preview */}
//           <div className="bg-white border rounded-xl p-4 shadow-sm">
//             <h3 className="text-sm font-semibold text-gray-900 mb-3">
//               Message Preview
//             </h3>

//             <div className="bg-gray-50 border rounded-lg p-3 text-sm text-gray-700">
//               🎉 <strong>Diwali Mega Sale!</strong>
//               <br />
//               Get up to 50% OFF on electronics, fashion, and home decor.
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }










// import Stepper from "../components/common/Stepper";
// import { useNavigate } from "react-router-dom";

// export default function CampaignReview() {
//   const navigate = useNavigate();

//   return (
//     <div className="bg-background-light dark:bg-background-dark min-h-screen">

//       {/* HEADER */}
//       <header className="flex items-center justify-between border-b bg-white dark:bg-[#1a162e] px-6 py-3">
//         <h2 className="font-bold text-lg">RCS Enterprise Platform</h2>

//         <div className="flex items-center gap-4">
//           <span className="text-sm font-bold">Acme Corp</span>
//           <div className="w-10 h-10 rounded-full bg-gray-300"></div>
//         </div>
//       </header>

//       <main className="max-w-[1280px] mx-auto py-8 px-4">

//         {/* TITLE */}
//         <div className="flex justify-between items-end border-b pb-6 mb-6">
//           <div>
//             <p className="text-sm text-gray-500">
//               Campaigns › Create New › <span className="text-primary">Review</span>
//             </p>
//             <h1 className="text-4xl font-black">Review & Confirm</h1>
//             <p className="text-gray-500">
//               Verify all details before launching your RCS campaign.
//             </p>
//           </div>

//           <button className="px-4 py-2 border rounded-lg">
//             Save Draft
//           </button>
//         </div>

//         {/* STEPPER */}
//         <Stepper currentStep={4} />

//         {/* GRID */}
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-6">

//           {/* LEFT */}
//           <div className="lg:col-span-8 space-y-6">

//             {/* SUCCESS ALERT */}
//             <div className="flex gap-4 bg-green-50 border border-green-200 p-4 rounded-lg">
//               <span className="material-symbols-outlined text-green-600">
//                 verified_user
//               </span>
//               <div>
//                 <h3 className="font-bold">Compliance Check Passed</h3>
//                 <p className="text-sm text-gray-600">
//                   All DLT templates match TRAI records.
//                 </p>
//               </div>
//             </div>

//             {/* WARNING */}
//             <div className="flex gap-4 bg-amber-50 border border-amber-200 p-4 rounded-lg">
//               <span className="material-symbols-outlined text-amber-600">
//                 warning
//               </span>
//               <div>
//                 <h3 className="font-bold">Cost Warning</h3>
//                 <p className="text-sm text-gray-600">
//                   Campaign will consume credits.
//                 </p>
//               </div>
//             </div>

//             {/* CAMPAIGN DETAILS */}
//             <div className="bg-white border rounded-xl shadow-sm">
//               <div className="p-4 border-b flex justify-between">
//                 <h3 className="font-bold">Campaign Details</h3>
//               </div>

//               <div className="p-6 grid md:grid-cols-2 gap-6">
//                 <div>
//                   <p className="text-xs text-gray-500">Campaign Name</p>
//                   <p className="font-medium">Diwali Mega Sale 2024</p>
//                 </div>

//                 <div>
//                   <p className="text-xs text-gray-500">Campaign Type</p>
//                   <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">
//                     Promotional
//                   </span>
//                 </div>

//                 <div>
//                   <p className="text-xs text-gray-500">Created By</p>
//                   <p>Admin User</p>
//                 </div>

//                 <div>
//                   <p className="text-xs text-gray-500">Tags</p>
//                   <div className="flex gap-2">
//                     <span className="px-2 py-1 bg-gray-100 text-xs">#Seasonal</span>
//                     <span className="px-2 py-1 bg-gray-100 text-xs">#Discount</span>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* DLT + AUDIENCE */}
//             <div className="grid md:grid-cols-2 gap-6">

//               <div className="bg-white border rounded-xl p-6">
//                 <h3 className="font-bold mb-4">DLT Info</h3>
//                 <p className="text-sm">Template ID: 1405998744552011</p>
//               </div>

//               <div className="bg-white border rounded-xl p-6">
//                 <h3 className="font-bold mb-4">Audience</h3>
//                 <p className="text-sm">12,450 Recipients</p>
//               </div>

//             </div>

//             {/* ACTION */}
//             <div className="flex justify-between pt-6 border-t">
//               <button
//                 onClick={() => navigate("/campaign/schedule")}
//                 className="px-6 py-2 border rounded-lg"
//               >
//                 Back
//               </button>

//               <button
//                 onClick={() => alert("Campaign Launched")}
//                 className="px-8 py-3 bg-primary text-white rounded-lg"
//               >
//                 Launch Campaign
//               </button>
//             </div>

//           </div>

//           {/* RIGHT - PHONE PREVIEW */}
//           <div className="lg:col-span-4">

//             <div className="sticky top-24 bg-white border rounded-xl p-6 shadow-lg">

//               <h3 className="font-bold mb-4">Device Preview</h3>

//               {/* PHONE */}
//               <div className="mx-auto w-[300px] h-[600px] bg-black rounded-[2.5rem] p-3 border-4">

//                 <div className="w-full h-full bg-white rounded-[2rem] flex flex-col overflow-hidden">

//                   {/* HEADER */}
//                   <div className="px-4 py-2 border-b flex items-center gap-2">
//                     <div className="w-8 h-8 bg-purple-300 rounded-full"></div>
//                     <div>
//                       <p className="text-xs font-bold">Acme Shop</p>
//                       <p className="text-[10px] text-gray-500">Verified</p>
//                     </div>
//                   </div>

//                   {/* CHAT */}
//                   <div className="flex-1 p-3 bg-gray-100 space-y-3">

//                     <div className="bg-white rounded-xl overflow-hidden shadow max-w-[85%]">

//                       <div className="h-32 bg-gray-300"></div>

//                       <div className="p-3">
//                         <h4 className="text-sm font-bold">
//                           🎆 Diwali Mega Sale is Live!
//                         </h4>
//                         <p className="text-xs text-gray-600">
//                           Get up to 50% OFF on electronics...
//                         </p>
//                       </div>
//                     </div>

//                     {/* BUTTONS */}
//                     <div className="flex gap-2">
//                       <button className="px-3 py-1 bg-white border rounded-full text-xs">
//                         Shop Now
//                       </button>
//                       <button className="px-3 py-1 bg-white border rounded-full text-xs">
//                         Call Support
//                       </button>
//                     </div>

//                   </div>

//                 </div>
//               </div>

//             </div>
//           </div>

//         </div>
//       </main>
//     </div>
//   );
// }












import Stepper from "../components/common/Stepper";
import { useNavigate } from "react-router-dom";

export default function CampaignReview() {
  const navigate = useNavigate();

  const handleLaunch = () => {
    alert("🚀 Campaign Launched Successfully!");
  };

  return (
    <div className="max-w-[1280px] mx-auto py-8 px-4 space-y-6">

      {/* HEADER (REMOVED TOP NAV as requested) */}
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

        <button className="px-4 py-2 border rounded-lg text-sm font-semibold">
          Save Draft
        </button>
      </div>

      {/* STEPPER */}
      <Stepper currentStep={4} />

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

        {/* LEFT SECTION */}
        <div className="lg:col-span-8 space-y-6">

          {/* SUCCESS ALERT */}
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

          {/* WARNING */}
          <div className="flex gap-4 bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
            <span className="material-symbols-outlined text-yellow-600">
              warning
            </span>
            <div>
              <h3 className="font-bold text-gray-900">Cost Warning</h3>
              <p className="text-sm text-gray-600">
                This campaign will consume approximately 15,000 credits.
              </p>
            </div>
          </div>

          {/* CAMPAIGN DETAILS */}
          <div className="bg-white border rounded-xl shadow-sm">
            <div className="px-6 py-4 border-b flex justify-between">
              <h3 className="font-bold text-lg">Campaign Details</h3>
            </div>

            <div className="p-6 grid md:grid-cols-2 gap-6">

              <div>
                <p className="text-xs text-gray-500">Campaign Name</p>
                <p className="font-medium text-gray-900">
                  Diwali Mega Sale 2024
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Campaign Type</p>
                <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">
                  Promotional
                </span>
              </div>

              <div>
                <p className="text-xs text-gray-500">Created By</p>
                <p className="text-gray-900">Admin User</p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Tags</p>
                <div className="flex gap-2">
                  <span className="px-2 py-1 bg-gray-100 text-xs">#Seasonal</span>
                  <span className="px-2 py-1 bg-gray-100 text-xs">#Discount</span>
                </div>
              </div>

            </div>
          </div>

          {/* DLT + AUDIENCE */}
          <div className="grid md:grid-cols-2 gap-6">

            {/* DLT */}
            <div className="bg-white border rounded-xl p-6">
              <h3 className="font-bold mb-4">DLT Information</h3>
              <p className="text-sm text-gray-700">Template ID: 1405998744552011</p>
              <p className="text-sm text-gray-700 mt-2">Sender: ACMESALE</p>
            </div>

            {/* AUDIENCE */}
            <div className="bg-white border rounded-xl p-6">
              <h3 className="font-bold mb-4">Target Audience</h3>
              <p className="text-sm text-gray-700">
                Premium Customers_North
              </p>
              <p className="text-xl font-bold text-indigo-600 mt-2">
                12,450
              </p>
            </div>

          </div>

          {/* SCHEDULE */}
          <div className="bg-white border rounded-xl p-6 flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-500">Scheduled Launch</p>
              <p className="font-bold text-lg">Oct 24, 2024 · 10:00 AM</p>
            </div>

            <div className="text-right">
              <p className="text-sm text-gray-500">Estimated Cost</p>
              <p className="text-2xl font-bold">₹ 4,357.50</p>
            </div>
          </div>

        </div>

        {/* RIGHT - PHONE PREVIEW */}
        <div className="lg:col-span-4">

          <div className="sticky top-24 bg-white border rounded-xl p-6 shadow-lg">

            <h3 className="font-bold text-lg mb-4">Device Preview</h3>

            {/* PHONE */}
            <div className="mx-auto w-[300px] h-[600px] bg-black rounded-[2.5rem] p-3 border-4">

              <div className="w-full h-full bg-white rounded-[2rem] flex flex-col overflow-hidden">

                {/* HEADER */}
                <div className="px-4 py-2 border-b flex items-center gap-2">
                  <div className="w-8 h-8 bg-purple-300 rounded-full"></div>
                  <div>
                    <p className="text-xs font-bold">Acme Shop</p>
                    <p className="text-[10px] text-gray-500">
                      Verified Business
                    </p>
                  </div>
                </div>

                {/* CHAT */}
                <div className="flex-1 p-3 bg-gray-100 space-y-3">

                  {/* CARD */}
                  <div className="bg-white rounded-xl overflow-hidden shadow max-w-[85%]">

                    <div className="h-32 bg-orange-300"></div>

                    <div className="p-3">
                      <h4 className="text-sm font-bold">
                        🎆 Diwali Mega Sale is Live!
                      </h4>
                      <p className="text-xs text-gray-600">
                        Get up to 50% OFF on electronics, fashion & more.
                      </p>
                    </div>
                  </div>

                  {/* BUTTONS */}
                  <div className="flex gap-2">
                    <button className="px-3 py-1 bg-white border rounded-full text-xs text-indigo-600">
                      Shop Now
                    </button>
                    <button className="px-3 py-1 bg-white border rounded-full text-xs text-indigo-600">
                      Call Support
                    </button>
                  </div>

                </div>

              </div>
            </div>

            <p className="text-xs text-gray-400 text-center mt-4">
              Preview may vary across devices.
            </p>
          </div>

        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="flex justify-between items-center border-t pt-6 mt-6">

        <label className="flex items-center gap-2 text-sm text-gray-600">
          <input type="checkbox" className="h-4 w-4" />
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
            className="px-8 py-3 bg-indigo-600 text-white rounded-lg flex items-center gap-2"
          >
            🚀 Launch Campaign
          </button>
        </div>
      </div>

    </div>
  );
}