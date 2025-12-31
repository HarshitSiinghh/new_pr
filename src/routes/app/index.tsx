

// import { useState, useEffect } from "react";
// import { createFileRoute } from "@tanstack/react-router";
// import { Clock, FileText,  Upload, ChevronRight, X } from "lucide-react";

// export const Route = createFileRoute("/app/")({
//   component: DashboardPage,
// });

// function DashboardPage() {

//   const initial = [
//     { id:"T-001",title:"Improve Packing Speed",status:"Not Started",estimated:"3 Hours" },
//     { id:"T-002",title:"Reduce Paper Waste",status:"In Progress",estimated:"5 Hours" },
//     { id:"T-003",title:"Machine Maintenance",status:"Completed",estimated:"2 Hours" },
//   ];

//   const [tasks,setTasks]=useState(initial);
//   const [selected,setSelected]=useState<any>(null);
//   const [timer,setTimer]=useState(0);

//   // Update Task Status
//   const update = (id:string,newStatus:any)=>{
//     setTasks(prev=>prev.map(t=>t.id===id?{...t,status:newStatus}:t));
//   };

//   useEffect(()=>{
//     if(selected?.status==="In Progress"){
//       const x=setInterval(()=>setTimer(t=>t+1),1000);
//       return()=>clearInterval(x);
//     }
//     setTimer(0);
//   },[selected]);


//   return (
// <div className="min-h-screen bg-[#F7FAFF] pt-24 pb-10 px-3 sm:px-5 md:pl-64 transition-all">

// <div className="max-w-5xl mx-auto space-y-8">

// {/* HEADER */}
// <h1 className="text-2xl sm:text-3xl font-bold flex items-center gap-2">
//   My Tasks <Clock className="text-blue-600"/>
// </h1>
// <p className="text-gray-500 text-sm">Track & complete your Kaizen workflow</p>


// {/* STATS */}
// <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
//   <Stat label="Pending" value={tasks.filter(t=>t.status==="Not Started").length} color="text-gray-700"/>
//   <Stat label="Active" value={tasks.filter(t=>t.status==="In Progress").length} color="text-blue-600"/>
//   <Stat label="Done" value={tasks.filter(t=>t.status==="Completed").length} color="text-green-600"/>
// </div>


// {/* DESKTOP TABLE (Only for large screen) */}
// <div className="hidden lg:block bg-white rounded-xl shadow-sm overflow-hidden">
//   <table className="w-full text-sm">
//     <thead className="bg-gray-50 text-xs text-gray-600 uppercase">
//       <tr>
//         <th className="p-4 text-left">Task</th>
//         <th className="p-4 text-center">Time</th>
//         <th className="p-4 text-center">Status</th>
//         <th className="p-4 text-right">Action</th>
//       </tr>
//     </thead>

//     <tbody>
//       {tasks.map(t=>(
//         <tr key={t.id} className="hover:bg-gray-50">

//           <td className="p-4 flex items-center gap-2"><FileText size={18}/><b>{t.title}</b></td>
//           <td className="text-center">{t.estimated}</td>
//           <td className="text-center"><Status status={t.status}/></td>

//           <td className="p-4 flex justify-end gap-2">
//             {t.status==="Not Started" && <Btn start onClick={()=>update(t.id,"In Progress")}/>}
//             {t.status==="In Progress" && <Btn finish onClick={()=>setSelected(t)}/>}
//             {t.status==="Completed" && <Done/>}
//           </td>

//         </tr>
//       ))}
//     </tbody>
//   </table>
// </div>


// {/* MOBILE + TABLET VIEW */}
// <div className="lg:hidden flex flex-col gap-4">
// {tasks.map(t=>(
//   <div key={t.id} className="bg-white p-4 rounded-xl shadow-sm space-y-3">

//     <div className="flex justify-between items-center">
//       <b>{t.title}</b> <Status status={t.status}/>
//     </div>

//     <p className="text-xs text-gray-500">{t.id} • {t.estimated}</p>

//     <div className="flex justify-center">
//       {t.status==="Not Started" && <Btn block start onClick={()=>update(t.id,"In Progress")}/>}
//       {t.status==="In Progress" && <Btn block finish onClick={()=>setSelected(t)}/>}
//       {t.status==="Completed" && <Done block/>}
//     </div>

//   </div>
// ))}
// </div>



// {/* MODAL FIXED & CLEAN */}
// {selected && (
//   <div className="fixed inset-0 bg-black/60 flex justify-center items-center p-4 z-[999]">
    
//     <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-6 flex flex-col gap-5">

//       {/* Header */}
//       <div className="flex justify-between items-center">
//         <h2 className="text-lg sm:text-xl font-semibold">{selected.title}</h2>
//         <button onClick={()=>setSelected(null)}><X size={22}/></button>
//       </div>

//       {/* Timer */}
//       <div className="bg-blue-600 text-white rounded-xl py-5 text-center text-3xl font-bold">
//         {timer}s
//       </div>

//       {/* Summary */}
//       <textarea className="w-full bg-gray-50 p-3 rounded-lg min-h-[90px] outline-none"
//         placeholder="Write summary..."
//       ></textarea>

//       {/* Upload */}
//       <label className="w-full border-2 border-dashed rounded-xl p-5 text-center cursor-pointer flex flex-col items-center gap-2 text-gray-700">
//         <Upload size={22}/>
//         <span className="text-sm font-medium">Upload Files</span>
//         <input type="file" className="hidden"/>
//       </label>

//       {/* Submit */}
//       <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 flex items-center justify-center gap-2 rounded-xl text-sm font-semibold">
//         Submit <ChevronRight size={18}/>
//       </button>

//     </div>
//   </div>
// )}

// </div>
// </div>
//   );
// }


// /******** COMPONENTS ********/

// const Status=({status}:{status:string})=>(
// <span className={`px-2 py-1 rounded text-xs
// ${status==="Not Started"?"bg-gray-200":
// status==="In Progress"?"bg-blue-200 text-blue-700":"bg-green-200 text-green-700"}`}>
//   {status}
// </span>
// )

// const Btn=({start,block,onClick}:any)=>(
// <button onClick={onClick}
// className={`px-4 py-2 rounded text-xs text-white shadow-sm flex justify-center items-center gap-1
// ${block?"w-[70%]":""}
// ${start?"bg-blue-600":"bg-green-600"}`}>
// {start?"Start":"Finish"}
// </button>
// )

// const Done=({block}:any)=>(
// <span className={`px-3 py-2 bg-green-600 text-white rounded text-xs font-bold shadow-sm
// ${block?"w-[70%] text-center block":""}`}>
//   Done ✔
// </span>
// )

// const Stat=({label,value,color}:any)=>(
// <div className="bg-white p-4 rounded-xl shadow-sm text-center">
// <p className="text-xs text-gray-500">{label}</p>
// <p className={`text-xl font-bold ${color}`}>{value}</p>
// </div>
// )


// export default DashboardPage;












import { useState, useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Clock, FileText, Upload, ChevronRight, X } from "lucide-react";
import { getTasks } from "../../services/taskService";  
export const Route = createFileRoute("/app/")({
  component: DashboardPage,
});

function DashboardPage() {

  const [tasks, setTasks] = useState<any[]>([]);
  const [selected, setSelected] = useState<any>(null);
  const [timer, setTimer] = useState(0);

  // Fetch tasks from mock/api
  useEffect(() => {
    loadTasks();
  }, []);

  async function loadTasks() {
    const data = await getTasks();
    setTasks(data);
  }

  const update = (id: string, newStatus: any) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status: newStatus } : t));
  };

  useEffect(() => {
    if (selected?.status === "In Progress") {
      const x = setInterval(() => setTimer(t => t + 1), 1000);
      return () => clearInterval(x);
    }
    setTimer(0);
  }, [selected]);

  return (
<div className="min-h-screen bg-[#F7FAFF] pt-24 pb-10 px-3 sm:px-5 md:pl-64 transition-all">

<div className="max-w-5xl mx-auto space-y-8">

{/* HEADER */}
<h1 className="text-2xl sm:text-3xl font-bold flex items-center gap-2">
  My Tasks <Clock className="text-blue-600"/>
</h1>
<p className="text-gray-500 text-sm">Track & complete your Kaizen workflow</p>

{/* STATS */}
<div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
  <Stat label="Pending" value={tasks.filter(t=>t.status==="Not Started").length} color="text-gray-700"/>
  <Stat label="Active" value={tasks.filter(t=>t.status==="In Progress").length} color="text-blue-600"/>
  <Stat label="Done" value={tasks.filter(t=>t.status==="Completed").length} color="text-green-600"/>
</div>

{/* DESKTOP TABLE */}
<div className="hidden lg:block bg-white rounded-xl shadow-sm overflow-hidden">
  <table className="w-full text-sm">
    <thead className="bg-gray-50 text-xs text-gray-600 uppercase">
      <tr>
        <th className="p-4 text-left">Task</th>
        <th className="p-4 text-center">Time</th>
        <th className="p-4 text-center">Status</th>
        <th className="p-4 text-right">Action</th>
      </tr>
    </thead>

    <tbody>
      {tasks.map(t=>(
        <tr key={t.id} className="hover:bg-gray-50">

          <td className="p-4 flex items-center gap-2"><FileText size={18}/><b>{t.title}</b></td>
          <td className="text-center">{t.estimated}</td>
          <td className="text-center"><Status status={t.status}/></td>

          <td className="p-4 flex justify-end gap-2">
            {t.status==="Not Started" && <Btn start onClick={()=>update(t.id,"In Progress")}/>}
            {t.status==="In Progress" && <Btn finish onClick={()=>setSelected(t)}/>}
            {t.status==="Completed" && <Done/>}
          </td>

        </tr>
      ))}
    </tbody>
  </table>
</div>

{/* MOBILE VIEW */}
<div className="lg:hidden flex flex-col gap-4">
{tasks.map(t=>(
  <div key={t.id} className="bg-white p-4 rounded-xl shadow-sm space-y-3">

    <div className="flex justify-between items-center">
      <b>{t.title}</b> <Status status={t.status}/>
    </div>

    <p className="text-xs text-gray-500">{t.id} • {t.estimated}</p>

    <div className="flex justify-center">
      {t.status==="Not Started" && <Btn block start onClick={()=>update(t.id,"In Progress")}/>}
      {t.status==="In Progress" && <Btn block finish onClick={()=>setSelected(t)}/>}
      {t.status==="Completed" && <Done block/>}
    </div>

  </div>
))}
</div>

{/* MODAL */}
{selected && (
  <div className="fixed inset-0 bg-black/60 flex justify-center items-center p-4 z-[999]">
    
    <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-6 flex flex-col gap-5">

      <div className="flex justify-between items-center">
        <h2 className="text-lg sm:text-xl font-semibold">{selected.title}</h2>
        <button onClick={()=>setSelected(null)}><X size={22}/></button>
      </div>

      <div className="bg-blue-600 text-white rounded-xl py-5 text-center text-3xl font-bold">
        {timer}s
      </div>

      <textarea className="w-full bg-gray-50 p-3 rounded-lg min-h-24 outline-none"
        placeholder="Write summary..."></textarea>

      <label className="w-full border-2 border-dashed rounded-xl p-5 text-center cursor-pointer flex flex-col items-center gap-2 text-gray-700">
        <Upload size={22}/>
        <span className="text-sm font-medium">Upload Files</span>
        <input type="file" className="hidden"/>
      </label>

      <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 flex items-center justify-center gap-2 rounded-xl text-sm font-semibold">
        Submit <ChevronRight size={18}/>
      </button>

    </div>
  </div>
)}

</div>
</div>
  );
}

/******** COMPONENTS ********/

const Status=({status}:{status:string})=>(
<span className={`px-2 py-1 rounded text-xs
${status==="Not Started"?"bg-gray-200":
status==="In Progress"?"bg-blue-200 text-blue-700":"bg-green-200 text-green-700"}`}>
  {status}
</span>
)

const Btn=({start,block,onClick}:any)=>(
<button onClick={onClick}
className={`px-4 py-2 rounded text-xs text-white shadow-sm flex justify-center items-center gap-1
${block?"w-[70%]":""}
${start?"bg-blue-600":"bg-green-600"}`}>
{start?"Start":"Finish"}
</button>
)

const Done=({block}:any)=>(
<span className={`px-3 py-2 bg-green-600 text-white rounded text-xs font-bold shadow-sm
${block?"w-[70%] text-center block":""}`}>
  Done ✔
</span>
)

const Stat=({label,value,color}:any)=>(
<div className="bg-white p-4 rounded-xl shadow-sm text-center">
<p className="text-xs text-gray-500">{label}</p>
<p className={`text-xl font-bold ${color}`}>{value}</p>
</div>
)

export default DashboardPage;
