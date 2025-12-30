// import { useState, type ChangeEvent } from "react";

// type Props = {
//   onFilterChange: (filters: { search: string; status: string }) => void;
// };

// export default function BrokerFilters({ onFilterChange }: Props) {
//   const [search, setSearch] = useState("");
//   const [status, setStatus] = useState("All Status");

//   const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
//     const value = e.target.value;
//     setSearch(value);
//     onFilterChange({ search: value, status });
//   };

//   const handleStatusChange = (e: ChangeEvent<HTMLSelectElement>) => {
//     const value = e.target.value;
//     setStatus(value);
//     onFilterChange({ search, status: value });
//   };

//   return (
//     <div className="bg-white rounded-xl text-sm shadow-sm p-4 flex flex-col sm:flex-row gap-4">
//       <input
//         type="text"
//         placeholder="Search brokers..."
//         value={search}
//         onChange={handleSearchChange}
//         className="w-full sm:w-64 px-3 py-2 bg-gray-100 text-gray-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//       />
//       <select
//         value={status}
//         onChange={handleStatusChange}
//         className="w-full sm:w-48 px-4 py-2 bg-gray-100 text-gray-500 rounded-lg focus:outline-none focus:outline-none focus:ring-2 focus:ring-blue-500"
//       >
//         <option>All Status</option>
//         <option>Pending</option>
//         <option>Active</option>
//         <option>Suspended</option>
//       </select>
//     </div>
//   );
// }
