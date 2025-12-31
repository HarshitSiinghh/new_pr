
// import { useState } from "react";
// import { createFileRoute } from "@tanstack/react-router";
// import { ChevronRight, X, User, } from "lucide-react";

// export const Route = createFileRoute("/app/AppLayout/users/")({
//   component: UsersPage,
// });

// // ================= MAIN PAGE =================
// function UsersPage() {
//   const [selectedKaizen, setSelectedKaizen] = useState<any>(null);

//   const user = {
//     name: "Harshit Singh",
//     department: "Production",
//     employeeId: "EMP1023",
//     email: "harshit@example.com",
//     joinedDate: "12 Jan 2024",
//     totalKaizen: 18,
//     approved: 10,
//     pending: 5,
//     rejected: 3,
//   };

//   const activity = [
//     { id: "001", title: "Improve Packing Efficiency", status: "Pending", date: "12/12/24", description: "New conveyor layout reduces bottle tipping.", impact: "High", cost: "Low" },
//     { id: "002", title: "Reduce Material Waste", status: "Approved", date: "10/12/24", description: "Optimized cutting saved 5% wastage.", impact: "Medium", cost: "Zero" },
//     { id: "003", title: "Machine Safety Fix", status: "Rejected", date: "08/12/24", description: "Requested safety sensors.", impact: "Critical", cost: "High" },
//     { id: "004", title: "LED Lighting Install", status: "Approved", date: "05/12/24", description: "Energy efficient LEDs installed.", impact: "Low", cost: "Medium" },
//   ];

//   const statusClass: Record<string, string> = {
//     Pending: "bg-yellow-100 text-yellow-700",
//     Approved: "bg-green-100 text-green-700",
//     Rejected: "bg-red-100 text-red-700",
//   };

//   return (
//     <div className="min-h-screen bg-[#F8FAFC] pt-20 md:pt-24 pb-12 px-3 sm:px-5 md:pl-[270px] transition-all">

//       <div className="max-w-5xl mx-auto space-y-8">

//         {/* HEADER */}
//         <header>
//           <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-2">
//             User Dashboard <User size={25} className="text-blue-600"/>
//           </h1>
//           <p className="text-gray-500 text-sm mt-1">Track your Kaizen performance & activity</p>
//         </header>

//         {/* PROFILE */}
//         <section className="bg-white rounded-xl p-6">
//           <h2 className="text-lg font-semibold mb-5">Personal Profile</h2>
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
//             <Info label="Name" value={user.name}/>
//             <Info label="Employee ID" value={user.employeeId}/>
//             <Info label="Email" value={user.email}/>
//             <Info label="Department" value={user.department}/>
//             <Info label="Joining Date" value={user.joinedDate}/>
//           </div>
//         </section>

//         {/* STATS */}
//         <section className="grid grid-cols-2 sm:grid-cols-4 gap-4">
//           <Stat label="Total Kaizens" value={user.totalKaizen} color="text-blue-600"/>
//           <Stat label="Approved" value={user.approved} color="text-green-600"/>
//           <Stat label="Pending" value={user.pending} color="text-yellow-600"/>
//           <Stat label="Rejected" value={user.rejected} color="text-red-600"/>
//         </section>

//         {/* RECENT ACTIVITY */}
//         <section className="bg-white rounded-xl p-6">

//           <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>

//           {/* Desktop Table */}
//           <div className="hidden sm:block">
//             <table className="w-full text-left text-sm">
//               <thead className="bg-gray-100">
//                 <tr>
//                   <th className="p-3">ID</th>
//                   <th className="p-3">Kaizen Title</th>
//                   <th className="p-3">Status</th>
//                   <th className="p-3 text-right">Action</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {activity.map(row => (
//                   <tr key={row.id} className="hover:bg-gray-50">
//                     <td className="p-3 text-gray-600">#{row.id}</td>
//                     <td className="p-3">{row.title}</td>
//                     <td className="p-3">
//                       <span className={`px-3 py-1 rounded-full text-xs ${statusClass[row.status]}`}>
//                         {row.status}
//                       </span>
//                     </td>
//                     <td className="p-3 text-right">
//                       <button onClick={() => setSelectedKaizen(row)} className="text-blue-600 flex justify-end gap-1 items-center">
//                         View <ChevronRight size={14}/>
//                       </button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>

//           {/* Mobile Cards */}
//           <div className="sm:hidden flex flex-col gap-4 mt-2">
//             {activity.map(row => (
//               <div key={row.id} className="p-4 rounded-xl bg-white shadow-[0_2px_7px_rgba(0,0,0,0.18)]">
//                 <div className="flex justify-between items-start">
//                   <p className="font-semibold">{row.title}</p>
//                   <span className={`px-2 py-[2px] text-[10px] rounded-full ${statusClass[row.status]}`}>
//                     {row.status}
//                   </span>
//                 </div>
//                 <p className="text-xs text-gray-500 mt-1">ID: #{row.id}</p>
//                 <p className="text-xs text-gray-500">Date: {row.date}</p>

//                 <button
//                   onClick={() => setSelectedKaizen(row)}
//                   className="w-full mt-3 py-[7px] text-blue-600 font-semibold text-xs rounded-lg bg-blue-50 flex justify-center items-center gap-1 active:scale-95"
//                 >
//                   View Details <ChevronRight size={11}/>
//                 </button>
//               </div>
//             ))}
//           </div>
//         </section>
//       </div>


//       {/* ================= MODAL ================= */}
//       {selectedKaizen && (
//         <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-[2000]">
//           <div className="bg-white w-full max-w-md rounded-xl overflow-hidden shadow-[0_4px_15px_rgba(0,0,0,0.28)]">

//             <div className="flex justify-between p-4">
//               <h3 className="text-lg font-semibold">Kaizen Details</h3>
//               <button onClick={() => setSelectedKaizen(null)} className="p-2 hover:bg-gray-200 rounded-full">
//                 <X size={20}/>
//               </button>
//             </div>

//             <div className="px-5 pb-4 space-y-3 text-sm">
//               <Detail label="Title" value={selectedKaizen.title}/>
//               <Detail label="Description" value={selectedKaizen.description}/>
//               <Detail label="Impact" value={selectedKaizen.impact}/>
//               <Detail label="Cost" value={selectedKaizen.cost}/>
//               <Detail label="Date" value={selectedKaizen.date}/>
//             </div>

//             <button 
//               onClick={() => setSelectedKaizen(null)}
//               className="w-full bg-blue-600 text-white py-3 text-[14px] font-semibold active:scale-95"
//             >
//               Close
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // ================= COMPONENTS =================
// const Info = ({ label, value }: any) => (
//   <div>
//     <p className="text-[11px] text-gray-500 font-semibold uppercase">{label}</p>
//     <p className="font-medium">{value}</p>
//   </div>
// );

// const Stat = ({ label, value, color }: any) => (
//   <div className="text-center p-4 rounded-xl bg-white">
//     <p className="text-gray-500 text-xs">{label}</p>
//     <p className={`text-xl font-semibold ${color}`}>{value}</p>
//   </div>
// );

// const Detail = ({ label, value }: any) => (
//   <p><b>{label}:</b> {value}</p>
// );

// export default UsersPage;







import { useState, useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ChevronRight, X, User } from "lucide-react";
import { getUserProfile, getUserActivity } from "../../../../services/userService"; // <-- API + Mock imported

export const Route = createFileRoute("/app/AppLayout/users/")({
  component: UsersPage,
});

// ================= MAIN PAGE =================
function UsersPage() {
  const [user, setUser] = useState<any>(null);
  const [activity, setActivity] = useState<any[]>([]);
  const [selectedKaizen, setSelectedKaizen] = useState<any>(null);

  // 🔥 Load Data from service
  useEffect(() => {
    loadUserData();
  }, []);

  async function loadUserData() {
    const profile = await getUserProfile();
    const logs = await getUserActivity();

    setUser(profile);
    setActivity(logs);
  }

  // Wait for data
  if (!user) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <div className="min-h-screen bg-[#F8FAFC] pt-20 md:pt-24 pb-12 px-3 sm:px-5 md:pl-67 transition-all">

      <div className="max-w-5xl mx-auto space-y-8">

        {/* HEADER */}
        <header>
          <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-2">
            User Dashboard <User size={25} className="text-blue-600"/>
          </h1>
          <p className="text-gray-500 text-sm mt-1">Track your Kaizen performance & activity</p>
        </header>

        {/* PROFILE */}
        <section className="bg-white rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-5">Personal Profile</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <Info label="Name" value={user.name}/>
            <Info label="Employee ID" value={user.employeeId}/>
            <Info label="Email" value={user.email}/>
            <Info label="Department" value={user.department}/>
            <Info label="Joining Date" value={user.joinedDate}/>
          </div>
        </section>

        {/* STATS */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <Stat label="Total Kaizens" value={user.totalKaizen} color="text-blue-600"/>
          <Stat label="Approved" value={user.approved} color="text-green-600"/>
          <Stat label="Pending" value={user.pending} color="text-yellow-600"/>
          <Stat label="Rejected" value={user.rejected} color="text-red-600"/>
        </section>

        {/* RECENT ACTIVITY */}
        <section className="bg-white rounded-xl p-6">

          <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>

          {/* Desktop Table */}
          <div className="hidden sm:block">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-3">ID</th>
                  <th className="p-3">Kaizen Title</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Action</th>
                </tr>
              </thead>

              <tbody>
                {activity.map(row => (
                  <tr key={row.id} className="hover:bg-gray-50">
                    <td className="p-3 text-gray-600">#{row.id}</td>
                    <td className="p-3">{row.title}</td>
                    <td className="p-3">
                      <span className={`px-3 py-1 rounded-full text-xs ${statusClass[row.status]}`}>
                        {row.status}
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      <button onClick={() => setSelectedKaizen(row)} className="text-blue-600 flex justify-end gap-1 items-center">
                        View <ChevronRight size={14}/>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="sm:hidden flex flex-col gap-4 mt-2">
            {activity.map(row => (
              <div key={row.id} className="p-4 rounded-xl bg-white shadow-[0_2px_7px_rgba(0,0,0,0.18)]">
                <div className="flex justify-between items-start">
                  <p className="font-semibold">{row.title}</p>
                  <span className={`px-2 py-1 text-[10px] rounded-full ${statusClass[row.status]}`}>
                    {row.status}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-1">ID: #{row.id}</p>
                <p className="text-xs text-gray-500">Date: {row.date}</p>

                <button
                  onClick={() => setSelectedKaizen(row)}
                  className="w-full mt-3 py-2 text-blue-600 font-semibold text-xs rounded-lg bg-blue-50 flex justify-center items-center gap-1 active:scale-95"
                >
                  View Details <ChevronRight size={11}/>
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* ================= MODAL ================= */}
      {selectedKaizen && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-[2000]">
          <div className="bg-white w-full max-w-md rounded-xl overflow-hidden shadow-[0_4px_15px_rgba(0,0,0,0.28)]">

            <div className="flex justify-between p-4">
              <h3 className="text-lg font-semibold">Kaizen Details</h3>
              <button onClick={() => setSelectedKaizen(null)} className="p-2 hover:bg-gray-200 rounded-full">
                <X size={20}/>
              </button>
            </div>

            <div className="px-5 pb-4 space-y-3 text-sm">
              <Detail label="Title" value={selectedKaizen.title}/>
              <Detail label="Description" value={selectedKaizen.description}/>
              <Detail label="Impact" value={selectedKaizen.impact}/>
              <Detail label="Cost" value={selectedKaizen.cost}/>
              <Detail label="Date" value={selectedKaizen.date}/>
            </div>

            <button 
              onClick={() => setSelectedKaizen(null)}
              className="w-full bg-blue-600 text-white py-3 text-[14px] font-semibold active:scale-95"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ================= COMPONENTS =================
const statusClass: Record<string, string> = {
  Pending: "bg-yellow-100 text-yellow-700",
  Approved: "bg-green-100 text-green-700",
  Rejected: "bg-red-100 text-red-700",
};

const Info = ({ label, value }: any) => (
  <div>
    <p className="text-[11px] text-gray-500 font-semibold uppercase">{label}</p>
    <p className="font-medium">{value}</p>
  </div>
);

const Stat = ({ label, value, color }: any) => (
  <div className="text-center p-4 rounded-xl bg-white">
    <p className="text-gray-500 text-xs">{label}</p>
    <p className={`text-xl font-semibold ${color}`}>{value}</p>
  </div>
);

const Detail = ({ label, value }: any) => (
  <p><b>{label}:</b> {value}</p>
);

export default UsersPage;
