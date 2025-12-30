// src/routes/admin/dashboard/-components/RecentActivity.tsx
const activities = [
  { id: 1, text: "New user registered", time: "2 minutes ago" },
  { id: 2, text: "Broker approved", time: "10 minutes ago" },
  { id: 3, text: "Trade executed", time: "30 minutes ago" },
  { id: 4, text: "Withdrawal request", time: "1 hour ago" },
];

export default function RecentActivity() {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
      <h2 className="text-base font-semibold text-gray-900 mb-4">
        Recent Activity
      </h2>

      <ul className="space-y-4">
        {activities.map((activity) => (
          <li
            key={activity.id}
            className="flex items-center justify-between text-sm"
          >
            <span className="text-gray-700">
              {activity.text}
            </span>
            <span className="text-xs text-gray-400">
              {activity.time}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

