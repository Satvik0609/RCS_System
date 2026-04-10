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
import { useEffect, useState } from "react";
import api from "../services/api";

const COLORS = ["#22c55e", "#ef4444", "#facc15"];

export default function CampaignAnalytics() {
  const [summary, setSummary] = useState(null);
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);

  // Mock engagement data since we don't have time-series backend for it yet.
  const engagementData = [
    { date: "Oct 01", reads: 20000, clicks: 8000 },
    { date: "Oct 08", reads: 30000, clicks: 12000 },
    { date: "Oct 15", reads: 25000, clicks: 15000 },
    { date: "Oct 22", reads: 40000, clicks: 20000 },
    { date: "Oct 29", reads: 50000, clicks: 25000 },
  ];

  const mediaData = [
    { name: "View Offer", clicks: 45210 },
    { name: "Winter Collection", clicks: 32105 },
    { name: "Dialer", clicks: 12500 },
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [sumRes, campRes] = await Promise.all([
          api.get('/analytics/summary'),
          api.get('/analytics/campaigns')
        ]);
        
        if (sumRes.data.success) setSummary(sumRes.data.data);
        if (campRes.data.success) setCampaigns(campRes.data.data);
      } catch (err) {
        console.error("Failed to fetch analytics");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleExport = () => {
    // We can use native window.location for file download since it attaches the token?
    // Actually, we must use axios to pass token, then trigger download
    api.get('/analytics/export', { responseType: 'blob' })
      .then(response => {
        const url = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', 'analytics_report.csv');
        document.body.appendChild(link);
        link.click();
      });
  };

  if (loading) return <div className="p-10 text-center">Loading Analytics...</div>;

  const deliveryData = [
    { name: "Delivered", value: summary?.totalDelivered || 0 },
    { name: "Failed", value: summary?.totalSent ? summary.totalSent - summary.totalDelivered : 0 },
  ];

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
          <span className="text-gray-500 cursor-pointer">🔔</span>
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
            </div>

            {/* EXPORT */}
            <button onClick={handleExport} className="px-5 py-2 bg-indigo-600 text-white rounded-lg shadow flex items-center gap-2">
              ⬇ Export Report
            </button>

          </div>
        </div>

        {/* KPI */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Total Sent", value: summary?.totalSent?.toLocaleString() || "0" },
            { label: "Total Delivered", value: summary?.totalDelivered?.toLocaleString() || "0" },
            { label: "Avg. Read Rate", value: `${summary?.avgReadRate || 0}%` },
            { label: "Avg. CTR", value: `${summary?.avgCtr || 0}%` },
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
                      <Cell key={index} fill={COLORS[index % COLORS.length]} />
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
            <h3 className="font-bold mb-4">Rich Media Performance (Sample)</h3>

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
                <th className="p-4 text-left">Campaign Name</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Recipients</th>
                <th className="p-4 text-right">Scheduled For</th>
              </tr>
            </thead>

            <tbody>
              {campaigns.map((row) => (
                <tr key={row.id} className="border-t hover:bg-gray-50 transition">
                  <td className="p-4 font-medium text-gray-900">{row.name}</td>
                  <td className="p-4 text-center">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      row.status === 'completed' ? 'bg-green-100 text-green-700' : 
                      row.status === 'pending' || row.status === 'draft' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {row.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="p-4 text-right">{row.recipient_count}</td>
                  <td className="p-4 text-right">{row.scheduled_at ? new Date(row.scheduled_at).toLocaleString() : 'Immediate'}</td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {campaigns.length === 0 && (
             <div className="p-6 text-center text-gray-500">No campaigns found. Create one to see it here.</div>
          )}
        </div>

      </div>
    </div>
  );
}