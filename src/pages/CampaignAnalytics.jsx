export default function CampaignAnalytics() {
  return (
    <div className="max-w-7xl mx-auto space-y-8">

      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Campaign Analytics
        </h1>
        <p className="text-gray-500 mt-1">
          Real-time insights into campaign performance.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Total Sent", value: "1.2M" },
          { label: "Delivered Rate", value: "98.5%" },
          { label: "Read Rate", value: "42.3%" },
          { label: "CTR", value: "15.7%" },
        ].map((item) => (
          <div
            key={item.label}
            className="bg-white border rounded-xl p-6 shadow-sm"
          >
            <p className="text-sm text-gray-500">{item.label}</p>
            <p className="text-2xl font-bold text-gray-900 mt-2">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      {/* Chart Placeholder */}
      <div className="bg-white border rounded-xl p-8 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Engagement Over Time
        </h2>
        <div className="h-64 flex items-center justify-center text-gray-400">
          📊 Chart Placeholder
        </div>
      </div>

      {/* Recent Campaigns Table */}
      <div className="bg-white border rounded-xl shadow-sm overflow-hidden">
        <div className="p-6 border-b">
          <h2 className="text-lg font-semibold text-gray-900">
            Recent Campaigns
          </h2>
        </div>

        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-500">
            <tr>
              <th className="px-6 py-3 text-left">Campaign</th>
              <th className="px-6 py-3 text-left">Status</th>
              <th className="px-6 py-3 text-right">Sent</th>
              <th className="px-6 py-3 text-right">Read Rate</th>
              <th className="px-6 py-3 text-right">CTR</th>
            </tr>
          </thead>

          <tbody className="divide-y">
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
              {
                name: "Welcome Journey",
                status: "Sending",
                sent: "12,050",
                read: "--",
                ctr: "--",
              },
            ].map((row) => (
              <tr key={row.name}>
                <td className="px-6 py-4">{row.name}</td>
                <td className="px-6 py-4">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      row.status === "Completed"
                        ? "bg-green-100 text-green-700"
                        : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {row.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">{row.sent}</td>
                <td className="px-6 py-4 text-right">{row.read}</td>
                <td className="px-6 py-4 text-right">{row.ctr}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}
