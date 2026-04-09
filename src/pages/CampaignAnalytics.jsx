// import PageHeader from "../components/common/PageHeader";
// import {
//   PieChart,
//   Pie,
//   Cell,
//   Tooltip,
//   Legend,
//   ResponsiveContainer,
// } from "recharts";

// /* STEP 5 — Dummy Campaign Details */
// const campaignDetails = {
//   name: "Diwali Sale Blast",
//   status: "Sent",
//   scheduledOn: "12 Jan 2026",
//   channel: "RCS",
// };

// /* STEP 2 — Dummy Pie Chart Data */
// const deliveryData = [
//   { name: "Delivered", value: 920 },
//   { name: "Failed", value: 80 },
//   { name: "Pending", value: 0 },
// ];

// const COLORS = ["#22c55e", "#ef4444", "#f59e0b"];

// export default function CampaignAnalytics() {
//   return (
//     <div className="max-w-6xl mx-auto space-y-8">

//       {/* Page Header */}
//       <PageHeader
//         title="Campaign Analytics"
//         subtitle="Real-time insights into campaign performance."
//         breadcrumb={["RCS Campaigns", "Analytics"]}
//       />

//       {/* STEP 5 — Campaign Details */}
//       <div className="bg-white dark:bg-[#1a1625] border border-gray-200 dark:border-[#2a2a35] rounded-xl p-6 shadow-sm">
//         <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
//           Campaign Details
//         </h2>

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
//           <div>
//             <p className="text-gray-500 dark:text-gray-400">Campaign Name</p>
//             <p className="font-medium text-gray-900 dark:text-white">
//               {campaignDetails.name}
//             </p>
//           </div>

//           <div>
//             <p className="text-gray-500 dark:text-gray-400">Status</p>
//             <span className="inline-block mt-1 px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
//               {campaignDetails.status}
//             </span>
//           </div>

//           <div>
//             <p className="text-gray-500 dark:text-gray-400">Scheduled On</p>
//             <p className="font-medium text-gray-900 dark:text-white">
//               {campaignDetails.scheduledOn}
//             </p>
//           </div>

//           <div>
//             <p className="text-gray-500 dark:text-gray-400">Channel</p>
//             <p className="font-medium text-gray-900 dark:text-white">
//               {campaignDetails.channel}
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* STEP 1 — KPI Cards */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//         {[
//           { label: "Total Sent", value: "1.2M" },
//           { label: "Delivered Rate", value: "98.5%" },
//           { label: "Read Rate", value: "42.3%" },
//           { label: "CTR", value: "15.7%" },
//         ].map((item) => (
//           <div
//             key={item.label}
//             className="bg-white dark:bg-[#1a1625] border border-gray-200 dark:border-[#2a2a35] rounded-xl p-6 shadow-sm hover:shadow-md transition"
//           >
//             <p className="text-sm text-gray-500 dark:text-gray-400">
//               {item.label}
//             </p>
//             <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
//               {item.value}
//             </p>
//           </div>
//         ))}
//       </div>

//       {/* STEP 2 & 3 — Working Pie Chart */}
//       <div className="bg-white dark:bg-[#1a1625] border border-gray-200 dark:border-[#2a2a35] rounded-xl p-8 shadow-sm">
//         <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
//           Message Delivery Breakdown
//         </h2>

//         <div className="h-72">
//           <ResponsiveContainer width="100%" height="100%">
//             <PieChart>
//               <Pie
//                 data={deliveryData}
//                 dataKey="value"
//                 nameKey="name"
//                 cx="50%"
//                 cy="50%"
//                 outerRadius={100}
//                 label
//               >
//                 {deliveryData.map((entry, index) => (
//                   <Cell
//                     key={`cell-${index}`}
//                     fill={COLORS[index % COLORS.length]}
//                   />
//                 ))}
//               </Pie>

//               <Tooltip />
//               <Legend />
//             </PieChart>
//           </ResponsiveContainer>
//         </div>
//       </div>

//       {/* STEP 4 — Dummy Analytics Table */}
//       <div className="bg-white dark:bg-[#1a1625] border border-gray-200 dark:border-[#2a2a35] rounded-xl shadow-sm overflow-hidden">
//         <div className="p-6 border-b border-gray-200 dark:border-[#2a2a35]">
//           <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
//             Recent Campaign Activity
//           </h2>
//         </div>

//         <table className="w-full text-sm">
//           <thead className="bg-gray-50 dark:bg-[#22202e] text-xs uppercase tracking-wider text-gray-500">
//             <tr>
//               <th className="px-6 py-3 text-left">Campaign</th>
//               <th className="px-6 py-3 text-left">Status</th>
//               <th className="px-6 py-3 text-right">Sent</th>
//               <th className="px-6 py-3 text-right">Read Rate</th>
//               <th className="px-6 py-3 text-right">CTR</th>
//             </tr>
//           </thead>

//           <tbody className="divide-y divide-gray-200 dark:divide-[#2a2a35]">
//             {[
//               {
//                 name: "Diwali Sale Blast",
//                 status: "Completed",
//                 sent: "150,000",
//                 read: "45.2%",
//                 ctr: "12.8%",
//               },
//               {
//                 name: "Loan Offer Campaign",
//                 status: "Completed",
//                 sent: "85,400",
//                 read: "38.1%",
//                 ctr: "9.4%",
//               },
//               {
//                 name: "Welcome Journey",
//                 status: "Sending",
//                 sent: "12,050",
//                 read: "--",
//                 ctr: "--",
//               },
//             ].map((row) => (
//               <tr key={row.name}>
//                 <td className="px-6 py-4 text-gray-900 dark:text-white">
//                   {row.name}
//                 </td>
//                 <td className="px-6 py-4">
//                   <span
//                     className={`px-2 py-1 rounded-full text-xs font-medium ${
//                       row.status === "Completed"
//                         ? "bg-green-100 text-green-700"
//                         : "bg-blue-100 text-blue-700"
//                     }`}
//                   >
//                     {row.status}
//                   </span>
//                 </td>
//                 <td className="px-6 py-4 text-right">{row.sent}</td>
//                 <td className="px-6 py-4 text-right">{row.read}</td>
//                 <td className="px-6 py-4 text-right">{row.ctr}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//     </div>
//   );
// }











// import {
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer,
//   PieChart,
//   Pie,
//   Cell,
//   BarChart,
//   Bar,
//   CartesianGrid,
//   Legend,
// } from "recharts";

// const engagementData = [
//   { date: "Oct 01", reads: 20000, clicks: 8000 },
//   { date: "Oct 08", reads: 30000, clicks: 12000 },
//   { date: "Oct 15", reads: 25000, clicks: 15000 },
//   { date: "Oct 22", reads: 40000, clicks: 20000 },
//   { date: "Oct 29", reads: 50000, clicks: 25000 },
// ];

// const deliveryData = [
//   { name: "Delivered", value: 85 },
//   { name: "Failed", value: 10 },
//   { name: "Pending", value: 5 },
// ];

// const mediaData = [
//   { name: "View Offer", clicks: 45210 },
//   { name: "Winter Collection", clicks: 32105 },
//   { name: "Dialer", clicks: 12500 },
// ];

// const COLORS = ["#22c55e", "#ef4444", "#facc15"];

// export default function CampaignAnalytics() {
//   return (
//     <div className="min-h-screen bg-[#f6f6f8] p-6 space-y-6">

//       {/* HEADER */}
//       <div className="flex justify-between items-end flex-wrap gap-4">
//         <div>
//           <h2 className="text-3xl font-bold">Campaign Performance</h2>
//           <p className="text-gray-500">
//             Real-time insights into engagement and delivery.
//           </p>
//         </div>

//         <button className="px-5 py-2 bg-indigo-600 text-white rounded-lg shadow">
//           Export Report
//         </button>
//       </div>

//       {/* KPI */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
//         {[
//           { label: "Total Sent", value: "1.2M" },
//           { label: "Delivered Rate", value: "98.5%" },
//           { label: "Read Rate", value: "42.3%" },
//           { label: "CTR", value: "15.7%" },
//         ].map((item) => (
//           <div key={item.label} className="bg-white p-5 rounded-xl shadow border">
//             <p className="text-gray-500 text-sm">{item.label}</p>
//             <h3 className="text-2xl font-bold mt-2">{item.value}</h3>
//           </div>
//         ))}
//       </div>

//       {/* GRAPH 1 */}
//       <div className="bg-white p-6 rounded-xl shadow border">
//         <h3 className="font-bold mb-4">Engagement Over Time</h3>

//         <div className="h-72">
//           <ResponsiveContainer>
//             <LineChart data={engagementData}>
//               <XAxis dataKey="date" />
//               <YAxis />
//               <Tooltip />
//               <CartesianGrid strokeDasharray="3 3" />
//               <Legend />
//               <Line type="monotone" dataKey="reads" stroke="#4f46e5" />
//               <Line type="monotone" dataKey="clicks" stroke="#818cf8" />
//             </LineChart>
//           </ResponsiveContainer>
//         </div>
//       </div>

//       {/* GRAPH 2 + 3 */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

//         {/* PIE */}
//         <div className="bg-white p-6 rounded-xl shadow border">
//           <h3 className="font-bold mb-4">Delivery Status</h3>

//           <div className="h-72">
//             <ResponsiveContainer>
//               <PieChart>
//                 <Pie data={deliveryData} dataKey="value" outerRadius={100}>
//                   {deliveryData.map((entry, index) => (
//                     <Cell key={index} fill={COLORS[index]} />
//                   ))}
//                 </Pie>
//                 <Tooltip />
//                 <Legend />
//               </PieChart>
//             </ResponsiveContainer>
//           </div>
//         </div>

//         {/* BAR */}
//         <div className="bg-white p-6 rounded-xl shadow border">
//           <h3 className="font-bold mb-4">Rich Media Performance</h3>

//           <div className="h-72">
//             <ResponsiveContainer>
//               <BarChart data={mediaData}>
//                 <XAxis dataKey="name" />
//                 <YAxis />
//                 <Tooltip />
//                 <CartesianGrid strokeDasharray="3 3" />
//                 <Bar dataKey="clicks" fill="#6366f1" />
//               </BarChart>
//             </ResponsiveContainer>
//           </div>
//         </div>

//       </div>

//       {/* TABLE */}
//       <div className="bg-white rounded-xl shadow border overflow-hidden">
//         <div className="p-6 border-b">
//           <h3 className="font-bold">Recent Campaigns</h3>
//         </div>

//         <table className="w-full text-sm">
//           <thead className="bg-gray-100 text-gray-500">
//             <tr>
//               <th className="p-4 text-left">Campaign</th>
//               <th className="p-4">Status</th>
//               <th className="p-4 text-right">Sent</th>
//               <th className="p-4 text-right">Read</th>
//               <th className="p-4 text-right">CTR</th>
//             </tr>
//           </thead>

//           <tbody>
//             {[
//               {
//                 name: "Diwali Sale Blast",
//                 status: "Completed",
//                 sent: "150,000",
//                 read: "45.2%",
//                 ctr: "12.8%",
//               },
//               {
//                 name: "Loan Offer Campaign",
//                 status: "Completed",
//                 sent: "85,400",
//                 read: "38.1%",
//                 ctr: "9.4%",
//               },
//             ].map((row) => (
//               <tr key={row.name} className="border-t">
//                 <td className="p-4">{row.name}</td>
//                 <td className="p-4 text-center">{row.status}</td>
//                 <td className="p-4 text-right">{row.sent}</td>
//                 <td className="p-4 text-right">{row.read}</td>
//                 <td className="p-4 text-right">{row.ctr}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//     </div>
//   );
// }












import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  CartesianGrid,
  Legend,
} from "recharts";

const engagementData = [
  { date: "Oct 01", reads: 20000, clicks: 8000 },
  { date: "Oct 08", reads: 30000, clicks: 12000 },
  { date: "Oct 15", reads: 25000, clicks: 15000 },
  { date: "Oct 22", reads: 40000, clicks: 20000 },
  { date: "Oct 29", reads: 50000, clicks: 25000 },
];

const deliveryData = [
  { name: "Delivered", value: 85 },
  { name: "Failed", value: 10 },
  { name: "Pending", value: 5 },
];

const mediaData = [
  { name: "View Offer", clicks: 45210 },
  { name: "Winter Collection", clicks: 32105 },
  { name: "Dialer", clicks: 12500 },
];

const COLORS = ["#22c55e", "#ef4444", "#facc15"];

export default function CampaignAnalytics() {
  return (
    <div className="min-h-screen bg-[#f6f6f8]">

      {/* TOP HEADER */}
      <header className="h-16 bg-white border-b flex items-center justify-between px-6">
        <div className="text-sm text-gray-500 flex items-center gap-1">
          <span>RCS Campaigns</span>
          <span>›</span>
          <span className="text-black font-medium">Analytics</span>
        </div>

        <div className="flex items-center gap-4">
          <input
            placeholder="Search campaigns..."
            className="h-9 px-4 rounded-lg bg-gray-100 text-sm w-64"
          />
          <span className="text-gray-500">🔔</span>
          <span className="text-gray-500">❓</span>
        </div>
      </header>

      {/* PAGE CONTENT */}
      <div className="p-6 space-y-6">

        {/* HEADER SECTION */}
        <div className="flex flex-col md:flex-row justify-between gap-4">

          <div>
            <h2 className="text-3xl font-bold">Campaign Performance</h2>
            <p className="text-gray-500 text-sm">
              Real-time insights into rich media engagement, delivery rates, and user interactions.
            </p>
          </div>

          <div className="flex flex-col gap-3 items-start md:items-end">

            {/* DATE FILTER */}
            <div className="flex bg-white border rounded-lg p-1 shadow-sm">
              <button className="px-3 py-1 text-xs bg-indigo-100 text-indigo-600 rounded">
                Last 30 Days
              </button>
              <button className="px-3 py-1 text-xs text-gray-500">
                Last 7 Days
              </button>
              <button className="px-3 py-1 text-xs text-gray-500">
                Custom
              </button>
            </div>

            {/* EXPORT */}
            <button className="px-5 py-2 bg-indigo-600 text-white rounded-lg shadow flex items-center gap-2">
              ⬇ Export Report
            </button>

          </div>
        </div>

        {/* FILTER BAR */}
        <div className="flex gap-3 flex-wrap">
          <select className="h-9 px-3 rounded-lg border bg-white text-sm">
            <option>All Campaigns</option>
          </select>

          <select className="h-9 px-3 rounded-lg border bg-white text-sm">
            <option>All Templates</option>
          </select>
        </div>

        {/* KPI */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Total Sent", value: "1.2M" },
            { label: "Delivered Rate", value: "98.5%" },
            { label: "Read Rate", value: "42.3%" },
            { label: "Avg. CTR", value: "15.7%" },
          ].map((item) => (
            <div key={item.label} className="bg-white p-5 rounded-xl border shadow-sm">
              <p className="text-gray-500 text-sm">{item.label}</p>
              <h3 className="text-2xl font-bold mt-2">{item.value}</h3>
            </div>
          ))}
        </div>

        {/* GRAPH 1 */}
        <div className="bg-white p-6 rounded-xl border shadow-sm">
          <h3 className="font-bold mb-4">Engagement Over Time</h3>

          <div className="h-72">
            <ResponsiveContainer>
              <LineChart data={engagementData}>
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <CartesianGrid strokeDasharray="3 3" />
                <Legend />
                <Line type="monotone" dataKey="reads" stroke="#4f46e5" />
                <Line type="monotone" dataKey="clicks" stroke="#818cf8" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* GRAPH 2 + 3 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* PIE */}
          <div className="bg-white p-6 rounded-xl border shadow-sm">
            <h3 className="font-bold mb-4">Delivery Status</h3>

            <div className="h-72">
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={deliveryData} dataKey="value" outerRadius={100}>
                    {deliveryData.map((entry, index) => (
                      <Cell key={index} fill={COLORS[index]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* BAR */}
          <div className="bg-white p-6 rounded-xl border shadow-sm">
            <h3 className="font-bold mb-4">Rich Media Performance</h3>

            <div className="h-72">
              <ResponsiveContainer>
                <BarChart data={mediaData}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <CartesianGrid strokeDasharray="3 3" />
                  <Bar dataKey="clicks" fill="#6366f1" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

        {/* TABLE */}
        <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
          <div className="p-6 border-b">
            <h3 className="font-bold">Recent Campaigns</h3>
          </div>

          <table className="w-full text-sm">
            <thead className="bg-gray-100 text-gray-500">
              <tr>
                <th className="p-4 text-left">Campaign</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Sent</th>
                <th className="p-4 text-right">Read</th>
                <th className="p-4 text-right">CTR</th>
              </tr>
            </thead>

            <tbody>
              {[
                {
                  name: "Diwali Sale Blast",
                  status: "Completed",
                  sent: "150,000",
                  read: "45.2%",
                  ctr: "12.8%",
                },
                {
                  name: "Loan Offer Campaign",
                  status: "Completed",
                  sent: "85,400",
                  read: "38.1%",
                  ctr: "9.4%",
                },
              ].map((row) => (
                <tr key={row.name} className="border-t">
                  <td className="p-4">{row.name}</td>
                  <td className="p-4 text-center">{row.status}</td>
                  <td className="p-4 text-right">{row.sent}</td>
                  <td className="p-4 text-right">{row.read}</td>
                  <td className="p-4 text-right">{row.ctr}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}