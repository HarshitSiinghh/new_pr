// src/routes/admin/dashboard/-components/StatCard.tsx
interface Props {
  title: string;
  value: string;
}

export default function StatCard({ title, value }: Props) {
  return (
    <div className="relative bg-gradient-to-r from-blue-300 to-indigo-400 rounded-2xl shadow-lg border-gray-100 p-5 overflow-hidden">
      {/* Accent bar */}
      {/* <div className="absolute inset-x-0 top-0 h-1 " /> */}

      <p className="text-xs font-medium text-gray-100 uppercase tracking-wide">
        {title}
      </p>
      <h2 className="text-2xl font-semibold text-white mt-3">
        {value}
      </h2>
    </div>
  );
}


