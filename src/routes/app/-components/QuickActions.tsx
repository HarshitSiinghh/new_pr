// // src/routes/admin/dashboard/-components/QuickActions.tsx
// import { Link } from "@tanstack/react-router";

// import { useState } from "react";
// import CreateAnnouncementModal from "../AppLayout/announcements/-components/CreateAnnouncementModel";
// // import CreateBrokerModal from "../AppLayout/brokers/-components/CreateBrokerModel";
// export default function QuickActions() {
//   // const [openBroker, setOpenbroker] = useState(false);
//   const [openAnnouncement, setOpenAnnouncement] = useState(false);
//   return (
//     <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 h-fit">
//       <h2 className="text-base font-semibold text-gray-900 mb-4">
//         Quick Actions
//       </h2>

//       <div className="space-y-3">
//         <button
//           onClick={() => setOpenAnnouncement(true)}
//           className="w-full text-sm py-2.5 rounded-lg bg-gradient-to-l from-blue-500 to-indigo-500 text-white  transition cursor-pointer"
//         >
//           Create Announcement
//         </button>

//         <button
//           // onClick={() => setOpenbroker(true)}
//           className="w-full text-sm py-2.5 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition cursor-pointer"
//         >
//           Add New Broker
//         </button>

//         <Link to="/app/AppLayout/reports">
//           <button className="w-full text-sm py-2.5 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition cursor-pointer">
//             View Reports
//           </button>
//         </Link>
//       </div>

//       <div className="p-2">
//         {openAnnouncement && <CreateAnnouncementModal onClose={() => setOpenAnnouncement(false)} />}
//         {/* {openBroker && <CreateBrokerModal open={openBroker} onClose={() => setOpenbroker(false)} />} */}
//       </div>
//     </div>
//   );
// }

