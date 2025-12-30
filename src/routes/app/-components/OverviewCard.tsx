import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Mon", trades: 240 },
  { name: "Tue", trades: 320 },
  { name: "Wed", trades: 280 },
  { name: "Thu", trades: 390 },
  { name: "Fri", trades: 420 },
  { name: "Sat", trades: 360 },
  { name: "Sun", trades: 480 },
];

export default function OverviewCard() {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
      <h2 className="text-base font-semibold text-gray-900 mb-4">
        Platform Overview
      </h2>

      {/* ✅ Chart */}
      <div className="h-52">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis
              dataKey="name"
              tick={{ fontSize: 12 }}
              stroke="#9ca3af"
            />
            <YAxis
              tick={{ fontSize: 12 }}
              stroke="#9ca3af"
            />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="trades"
              stroke="#2563eb"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <p className="text-xs text-gray-500 mt-4">
        This section displays weekly trading activity.
      </p>
    </div>
  );
}
