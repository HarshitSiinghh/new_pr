

// import { useState } from "react";
// import { createFileRoute } from "@tanstack/react-router";
// import {
//   AudioLines,
//   Search,
//   Eye,
//   Calendar,
//   Clock,
//   FileText,
//   X,
// } from "lucide-react";

// export const Route = createFileRoute("/app/AppLayout/brokers/")({
//   component: BrokersPage,
// });

// function BrokersPage() {
//   const [selected, setSelected] = useState<any | null>(null);
//   const [search, setSearch] = useState("");

//   const data = [
//     {
//       id: "KZ-101",
//       title: "Improve Packaging Time",
//       status: "Pending",
//       submitted: "05 Jan 2025",
//       updated: "08 Jan 2025",
//       description: "Improve workflow of packaging to reduce processing time.",
//       remarks: "Awaiting supervisor review.",
//     },
//     {
//       id: "KZ-102",
//       title: "Reduce Paper Wastage",
//       status: "Approved",
//       submitted: "02 Jan 2025",
//       updated: "06 Jan 2025",
//       description: "Switch to digital docs for reduced paper usage.",
//       remarks: "Already implemented successfully.",
//     },
//     {
//       id: "KZ-103",
//       title: "New Conveyor Fix",
//       status: "In Progress",
//       submitted: "01 Jan 2025",
//       updated: "10 Jan 2025",
//       description: "Fix alignment issue for smoother movement.",
//       remarks: "Work currently ongoing.",
//     },
//     {
//       id: "KZ-104",
//       title: "Tool Storage Improvement",
//       status: "Rejected",
//       submitted: "28 Dec 2024",
//       updated: "30 Dec 2024",
//       description: "Install organized tool rack & labeling.",
//       remarks: "Rejected due to budget limit.",
//     },
//   ];

//   const badge = (status: string) => {
//     const styles: Record<string, string> = {
//       Approved: "bg-emerald-50 text-emerald-600 border border-emerald-200",
//       Pending: "bg-amber-50 text-amber-600 border border-amber-200",
//       Rejected: "bg-rose-50 text-rose-600 border border-rose-200",
//       "In Progress": "bg-blue-50 text-blue-600 border border-blue-200",
//     };
//     return styles[status] || "bg-gray-50 text-gray-600 border";
//   };

//   const filtered = data.filter(
//     (x) =>
//       x.id.toLowerCase().includes(search.toLowerCase()) ||
//       x.title.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div className="min-h-screen bg-[#F8FAFC] pt-24 pb-14 px-4 sm:px-6 transition-all md:pl-[280px]">

//       <div className="max-w-6xl mx-auto space-y-6">

//         {/* HEADER */}
//         <div className="flex flex-col md:flex-row justify-between gap-4">
//           <div>
//             <h1 className="text-3xl font-extrabold text-gray-900 flex items-center gap-2">
//               Kaizen Tracker <AudioLines size={26} className="text-blue-600" />
//             </h1>
//             <p className="text-gray-500 text-sm mt-1">
//               Track improvement tasks & workflow progress.
//             </p>
//           </div>

//           <div className="relative w-full md:w-72">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
//             <input
//               placeholder="Search kaizen..."
//               onChange={(e) => setSearch(e.target.value)}
//               className="w-full pl-10 pr-3 py-2 bg-white border rounded-xl focus:ring-blue-100 focus:border-blue-500 outline-none"
//             />
//           </div>
//         </div>


//         {/* DESKTOP TABLE */}
//         <div className="hidden lg:block bg-white rounded-2xl shadow-sm overflow-hidden">
//           <table className="w-full">
//             <thead className="bg-gray-50 text-gray-600 text-xs uppercase font-bold">
//               <tr>
//                 <th className="px-6 py-4">ID</th>
//                 <th className="px-6 py-4">Title</th>
//                 <th className="px-6 py-4 text-center">Status</th>
//                 <th className="px-6 py-4 text-center">Submitted</th>
//                 <th className="px-6 py-4 text-center">Updated</th>
//                 <th className="px-6 py-4 text-right">Action</th>
//               </tr>
//             </thead>

//             <tbody className="divide-y">
//               {filtered.map((x) => (
//                 <tr key={x.id} className="hover:bg-blue-50/40">
//                   <td className="px-6 py-4 font-mono text-gray-500 font-semibold">{x.id}</td>
//                   <td className="px-6 py-4 font-medium">{x.title}</td>
//                   <td className="px-6 py-4 text-center">
//                     <span className={`px-3 py-[3px] text-[11px] rounded-full font-semibold ${badge(x.status)}`}>
//                       {x.status}
//                     </span>
//                   </td>
//                   <td className="px-6 py-4 text-center">{x.submitted}</td>
//                   <td className="px-6 py-4 text-center">{x.updated}</td>
//                   <td className="px-6 py-4 text-right">
//                     <button
//                       onClick={() => setSelected(x)}
//                       className="text-blue-600 font-semibold hover:text-blue-800 flex items-center gap-1 justify-end"
//                     >
//                       <Eye size={15}/> View
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>


//         {/* MOBILE CARDS */}
//         <div className="lg:hidden flex flex-col gap-5">
//           {filtered.map((x) => (
//             <div key={x.id} className="bg-white p-5 rounded-2xl shadow space-y-3">

//               <div className="flex justify-between items-start">
//                 <div>
//                   <h3 className="font-semibold text-[15px]">{x.title}</h3>
//                   <p className="text-xs text-gray-500 mt-1">{x.id} • {x.submitted}</p>
//                 </div>

//                 <span className={`px-3 py-[3px] text-[11px] rounded-full font-semibold ${badge(x.status)}`}>
//                   {x.status}
//                 </span>
//               </div>

//               <button
//                 onClick={() => setSelected(x)}
//                 className="w-full py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 active:scale-[.97]"
//               >
//                 View Details
//               </button>
//             </div>
//           ))}
//         </div>


//         {/* MODAL */}
//         {selected && (
//           <div className="fixed inset-0 z-[4000] flex items-center justify-center p-4">
//             <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSelected(null)} />

//             <div className="relative bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden">

//               <div className="p-6 border-b flex justify-between items-center">
//                 <div className="flex items-center gap-2">
//                   <FileText size={20} className="text-blue-600"/>
//                   <h3 className="font-bold text-lg">Kaizen Details</h3>
//                 </div>
//                 <button onClick={() => setSelected(null)} className="p-2 hover:bg-gray-100 rounded-full">
//                   <X size={20}/>
//                 </button>
//               </div>

//               <div className="p-6 space-y-5">
                
//                 <div className="grid grid-cols-2 gap-4 text-sm">
//                   <div className="bg-gray-50 p-3 rounded-xl">
//                     <p className="text-[10px] font-bold text-gray-500 flex items-center gap-1"><Calendar size={11}/> Submitted</p>
//                     <p className="font-bold mt-1">{selected.submitted}</p>
//                   </div>

//                   <div className="bg-gray-50 p-3 rounded-xl">
//                     <p className="text-[10px] font-bold text-gray-500 flex items-center gap-1"><Clock size={11}/> Updated</p>
//                     <p className="font-bold mt-1">{selected.updated}</p>
//                   </div>
//                 </div>

//                 <div>
//                   <p className="text-[10px] font-bold text-gray-500">Status</p>
//                   <span className={`px-3 py-[3px] mt-1 inline-block rounded-full text-[11px] font-semibold ${badge(selected.status)}`}>
//                     {selected.status}
//                   </span>
//                 </div>

//                 <div>
//                   <p className="text-[10px] font-bold text-gray-500">Description</p>
//                   <p className="text-sm text-gray-700 mt-1">{selected.description}</p>
//                 </div>

//                 <div>
//                   <p className="text-[10px] font-bold text-gray-500">Admin Remarks</p>
//                   <p className="text-sm text-gray-700 italic mt-1">{selected.remarks}</p>
//                 </div>
//               </div>

//               <div className="p-5 bg-gray-50 flex justify-end">
//                 <button
//                   onClick={() => setSelected(null)}
//                   className="px-8 py-2.5 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 active:scale-95"
//                 >
//                   Done
//                 </button>
//               </div>

//             </div>
//           </div>
//         )}

//       </div>
//     </div>
//   );
// }

// export default BrokersPage;









import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  AudioLines,
  Search,
  Eye,
  Calendar,
  Clock,
  FileText,
  X,
} from "lucide-react";

export const Route = createFileRoute("/app/AppLayout/brokers/")({
  component: BrokersPage,
});

function BrokersPage() {
  const [selected, setSelected] = useState<any | null>(null);
  const [search, setSearch] = useState("");

  const data = [
    {
      id: "KZ-101",
      title: "Improve Packaging Time",
      status: "Pending",
      submitted: "05 Jan 2025",
      updated: "08 Jan 2025",
      description: "Improve workflow of packaging to reduce processing time.",
      remarks: "Awaiting supervisor review.",
    },
    {
      id: "KZ-102",
      title: "Reduce Paper Wastage",
      status: "Approved",
      submitted: "02 Jan 2025",
      updated: "06 Jan 2025",
      description: "Switch to digital docs for reduced paper usage.",
      remarks: "Already implemented successfully.",
    },
    {
      id: "KZ-103",
      title: "New Conveyor Fix",
      status: "In Progress",
      submitted: "01 Jan 2025",
      updated: "10 Jan 2025",
      description: "Fix alignment issue for smoother movement.",
      remarks: "Work currently ongoing.",
    },
    {
      id: "KZ-104",
      title: "Tool Storage Improvement",
      status: "Rejected",
      submitted: "28 Dec 2024",
      updated: "30 Dec 2024",
      description: "Install organized tool rack & labeling.",
      remarks: "Rejected due to budget limit.",
    },
  ];

  const badge = (status: string) => {
    const styles: Record<string, string> = {
      Approved: "bg-emerald-50 text-emerald-600 border border-emerald-200",
      Pending: "bg-amber-50 text-amber-600 border border-amber-200",
      Rejected: "bg-rose-50 text-rose-600 border border-rose-200",
      "In Progress": "bg-blue-50 text-blue-600 border border-blue-200",
    };
    return styles[status] || "bg-gray-50 text-gray-600 border";
  };

  const filtered = data.filter(
    (x) =>
      x.id.toLowerCase().includes(search.toLowerCase()) ||
      x.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] pt-24 pb-14 px-4 sm:px-6 transition-all md:pl-[280px]">
      <div className="max-w-6xl mx-auto space-y-6">

        {/* HEADER */}
        <div className="flex flex-col md:flex-row justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 flex items-center gap-2">
              Kaizen Tracker <AudioLines size={26} className="text-blue-600" />
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              Track improvement tasks & workflow progress.
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              placeholder="Search kaizen..."
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-3 py-2 bg-white border rounded-xl focus:ring-blue-100 focus:border-blue-500 outline-none"
            />
          </div>
        </div>


        {/* DESKTOP TABLE */}
        <div className="hidden lg:block bg-white rounded-2xl shadow-sm overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 text-gray-600 text-xs uppercase font-bold">
              <tr>
                <th className="px-6 py-4">ID</th>
                <th className="px-6 py-4">Title</th>
                <th className="px-6 py-4 text-center">Status</th>
                <th className="px-6 py-4 text-center">Submitted</th>
                <th className="px-6 py-4 text-center">Updated</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y">
              {filtered.map((x) => (
                <tr key={x.id} className="hover:bg-blue-50/40">
                  <td className="px-6 py-4 font-mono text-gray-500 font-semibold">{x.id}</td>
                  <td className="px-6 py-4 font-medium">{x.title}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`px-3 py-[3px] text-[11px] rounded-full font-semibold ${badge(x.status)}`}>
                      {x.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">{x.submitted}</td>
                  <td className="px-6 py-4 text-center">{x.updated}</td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => setSelected(x)}
                      className="text-blue-600 font-semibold hover:text-blue-800 flex items-center gap-1 justify-end"
                    >
                      <Eye size={15}/> View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>


        {/* MOBILE CARDS */}
        <div className="lg:hidden flex flex-col gap-5">
          {filtered.map((x) => (
            <div key={x.id} className="bg-white p-5 rounded-2xl shadow space-y-3">

              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-[15px]">{x.title}</h3>
                  <p className="text-xs text-gray-500 mt-1">{x.id} • {x.submitted}</p>
                </div>

                <span className={`px-3 py-[3px] text-[11px] rounded-full font-semibold ${badge(x.status)}`}>
                  {x.status}
                </span>
              </div>

              {/* Smaller Centered Button */}
              <button
                onClick={() => setSelected(x)}
                className="px-6 py-2 bg-blue-600 text-white rounded-xl font-semibold text-sm 
                           mx-auto block hover:bg-blue-700 active:scale-[.97]"
              >
                View Details
              </button>
            </div>
          ))}
        </div>


        {/* MODAL */}
        {selected && (
          <div className="fixed inset-0 z-[4000] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSelected(null)} />

            <div className="relative bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden">

              <div className="p-6 border-b flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <FileText size={20} className="text-blue-600"/>
                  <h3 className="font-bold text-lg">Kaizen Details</h3>
                </div>
                <button onClick={() => setSelected(null)} className="p-2 hover:bg-gray-100 rounded-full">
                  <X size={20}/>
                </button>
              </div>

              <div className="p-6 space-y-5">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="bg-gray-50 p-3 rounded-xl">
                    <p className="text-[10px] font-bold text-gray-500 flex items-center gap-1"><Calendar size={11}/> Submitted</p>
                    <p className="font-bold mt-1">{selected.submitted}</p>
                  </div>

                  <div className="bg-gray-50 p-3 rounded-xl">
                    <p className="text-[10px] font-bold text-gray-500 flex items-center gap-1"><Clock size={11}/> Updated</p>
                    <p className="font-bold mt-1">{selected.updated}</p>
                  </div>
                </div>

                <div>
                  <p className="text-[10px] font-bold text-gray-500">Status</p>
                  <span className={`px-3 py-[3px] mt-1 inline-block rounded-full text-[11px] font-semibold ${badge(selected.status)}`}>
                    {selected.status}
                  </span>
                </div>

                <div>
                  <p className="text-[10px] font-bold text-gray-500">Description</p>
                  <p className="text-sm text-gray-700 mt-1">{selected.description}</p>
                </div>

                <div>
                  <p className="text-[10px] font-bold text-gray-500">Admin Remarks</p>
                  <p className="text-sm text-gray-700 italic mt-1">{selected.remarks}</p>
                </div>
              </div>

              <div className="p-5 bg-gray-50 flex justify-end">
                <button
                  onClick={() => setSelected(null)}
                  className="px-8 py-2.5 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 active:scale-95"
                >
                  Done
                </button>
              </div>

            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default BrokersPage;
