// interface Props {
//   broker: {
//     name: string;
//     email: string;
//     users: number;
//     status: string;
//   };
// }

// export default function BrokerCard({ broker }: Props) {
//   return (
//     <div className="bg-white rounded-xl shadow-sm p-4 space-y-2 w-full">
//       <div className="flex justify-between items-center">
//         <h3 className="font-semibold">{broker.name}</h3>
//         <span
//           className={`px-3 py-1 rounded-full text-xs font-medium ${
//             broker.status === "Active"
//               ? "bg-green-100 text-green-700"
//               : broker.status === "Pending"
//               ? "bg-yellow-100 text-yellow-700"
//               : "bg-red-100 text-red-700"
//           }`}
//         >
//           {broker.status}
//         </span>
//       </div>

//       <p className="text-sm text-gray-600">{broker.email}</p>
//       <p className="text-sm">
//         <span className="text-gray-500">Users:</span> {broker.users}
//       </p>

//       <div className="flex gap-3 pt-2">
//         <button className="flex-1 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-sm  transition">
//           View
//         </button>

//         {broker.status === "Pending" && (
//           <button className="flex-1 py-2 rounded-lg bg-gradient-to-r from-green-500 to-emerald-400 text-white text-sm  transition">
//             Approve
//           </button>
//         )}

//         {broker.status === "Active" && (
//           <button className="flex-1 py-2 rounded-lg bg-gradient-to-r from-red-400 to-rose-400 text-white text-sm  transition">
//             Suspend
//           </button>
//         )}
//       </div>
//     </div>
//   );
// }
