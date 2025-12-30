// import { X } from "lucide-react";

// type Props = {
//   open: boolean;
//   onClose: () => void;
// };

// export default function CreateBrokerModal({ open, onClose }: Props) {
//   if (!open) return null;

//   return (
//     <>
//       {/* Overlay */}
//       <div
//         className="fixed inset-0 z-40 "
//         onClick={onClose}
//       />

//       {/* Modal */}
//       <div className="fixed inset-0 z-50 bg-[#0f0f0f65] flex items-center justify-center p-4">
//         <div className="w-full max-w-lg bg-white rounded-xl shadow-lg overflow-hidden">
          
//           {/* Header */}
//           <div className="flex items-center justify-between px-6 py-4 ">
//             <h2 className="text-lg font-semibold">Add New Broker</h2>
//             {/* <button onClick={onClose}>
//               <X className="w-5 h-5 text-gray-500 hover:text-gray-700" />
//             </button> */}
//           </div>

//           {/* Body */}
//           <div className="px-6 py-4 space-y-4 max-h-[70vh] overflow-y-auto">

//             <div>
//               <label className="block text-sm font-medium mb-1">
//                 Broker Name
//               </label>
//               <input
//                 type="text"
//                 placeholder="Alpha Markets"
//                 className="w-full rounded-lg bg-gray-100 text-gray-500 text-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium mb-1">
//                 Business Email
//               </label>
//               <input
//                 type="email"
//                 placeholder="contact@broker.com"
//                 className="w-full rounded-lg bg-gray-100 text-gray-500 text-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium mb-1">
//                 Phone Number
//               </label>
//               <input
//                 type="tel"
//                 placeholder="+91 9876543210"
//                 className="w-full rounded-lg bg-gray-100 text-gray-500 text-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium mb-1">
//                 Broker Status
//               </label>
//               <select className="w-full rounded-lg bg-gray-100 text-gray-500 text-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
//                 <option>Active</option>
//                 <option>Pending</option>
//                 <option>Suspended</option>
//               </select>
//             </div>

//             <div>
//               <label className="block text-sm font-medium mb-1">
//                 Commission %
//               </label>
//               <input
//                 type="number"
//                 placeholder="10"
//                 className="w-full rounded-lg bg-gray-100 text-gray-500 text-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
//               />
//             </div>

//           </div>

//           {/* Footer */}
//           <div className="flex justify-end gap-3 px-6 py-4">
//             <button
//               onClick={onClose}
//               className="px-4 py-2 rounded-lg bg-gray-100 text-gray-500 text-sm cursor-pointer hover:bg-gray-50"
//             >
//               Cancel
//             </button>
//             <button
//               className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-sm cursor-pointer "
//             >
//               Create Broker
//             </button>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }
