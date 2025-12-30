import { useState } from "react";

export type Filters = {
  search: string;
  status: string;
  kyc: string;
};

type Props = {
  onFilterChange: (filters: Filters) => void;
};

export default function TraderFilters({ onFilterChange }: Props) {
  const [filters, setFilters] = useState<Filters>({
    search: "",
    status: "",
    kyc: "",
  });

  const updateFilters = (updated: Partial<Filters>) => {
    const newFilters = { ...filters, ...updated };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-4 flex flex-wrap flex-col sm:flex-row gap-4">
      {/* Search */}
      <input
        type="text"
        placeholder="Search traders..."
        className="w-full text-sm sm:w-64 px-4 py-2 bg-gray-100 text-gray-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={filters.search}
        onChange={(e) => updateFilters({ search: e.target.value })}
      />

      {/* Status */}
      <select
        className="w-full text-sm sm:w-48 px-4 py-2 bg-gray-100 text-gray-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={filters.status}
        onChange={(e) => updateFilters({ status: e.target.value })}
      >
        <option value="">All Status</option>
        <option value="Active">Active</option>
        <option value="Blocked">Blocked</option>
      </select>

      {/* KYC */}
      <select
        className="w-full text-sm sm:w-48 px-4 py-2 bg-gray-100 text-gray-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={filters.kyc}
        onChange={(e) => updateFilters({ kyc: e.target.value })}
      >
        <option value="">KYC Status</option>
        <option value="Verified">Verified</option>
        <option value="Pending">Pending</option>
      </select>
    </div>
  );
}
