// // src/routes/admin/brokers/-components/BrokersTable.tsx
// import BrokerCard from "./BrokerCard";

// type Broker = {
//   id: number;
//   name: string;
//   email: string;
//   status: string;
//   users: number;
// };

// type Props = {
//   brokers: Broker[];
// };

// export default function BrokersTable({ brokers }: Props) {
//   return (
//     <>
//       {/* Desktop Table */}
//       <div className="hidden md:block overflow-auto">
//         <div className="lg:max-w-[1440px] md:max-w-[500px] mx-auto w-full -xl shadow-sm">
//           <table className="w-full text-sm bg-white rounded-xl">
//             <thead className="bg-gray-50 text-gray-600">
//               <tr>
//                 <th className="text-left px-6 py-3">Broker Name</th>
//                 <th className="text-left px-6 py-3">Email</th>
//                 <th className="text-left px-6 py-3">Users</th>
//                 <th className="text-left px-6 py-3">Status</th>
//                 <th className="text-right px-6 py-3">Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {brokers.map((broker) => (
//                 <tr key={broker.id} className="border-t border-gray-400">
//                   <td className="px-6 py-4 font-medium">{broker.name}</td>
//                   <td className="px-6 py-4 text-gray-600">{broker.email}</td>
//                   <td className="px-6 py-4">{broker.users}</td>
//                   <td className="px-6 py-4">
//                     <span
//                       className={`px-3 py-1 rounded-full text-xs font-medium ${
//                         broker.status === "Active"
//                           ? "bg-green-100 text-green-700"
//                           : broker.status === "Pending"
//                           ? "bg-yellow-100 text-yellow-700"
//                           : "bg-red-100 text-red-700"
//                       }`}
//                     >
//                       {broker.status}
//                     </span>
//                   </td>
//                   <td className="px-6 py-4 text-right space-x-2">
//                     <button className="text-blue-600 hover:underline">View</button>
//                     {broker.status === "Pending" && (
//                       <button className="text-green-600 hover:underline">Approve</button>
//                     )}
//                     {broker.status === "Active" && (
//                       <button className="text-red-600 hover:underline">Suspend</button>
//                     )}
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* Mobile Cards */}
//       <div className="md:hidden space-y-4">
//         <div className="lg:max-w-[1440px] flex flex-col gap-4 md:max-w-[500px] mx-auto w-full">
//           {brokers.map((broker) => (
//             <BrokerCard key={broker.id} broker={broker} />
//           ))}
//         </div>
//       </div>
//     </>
//   );
// }
