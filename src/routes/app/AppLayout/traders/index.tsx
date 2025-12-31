


// import { useState } from "react";
// import { createFileRoute } from "@tanstack/react-router";
// import { BadgePlus, Send, Camera, Film, Info, ClipboardList, Lightbulb } from 'lucide-react';

// export const Route = createFileRoute("/app/AppLayout/traders/")({
//   component: TradersPage,
// });

// function TradersPage() {
//   const [form, setForm] = useState({
//     name: "",
//     department: "",
//     summary: "",
//     problem: "",
//     currentSituation: "",
//     rootCause: "",
//     solution: "",
//     benefits: "",
//     estimatedTime: "",
//     photos: [] as File[],
//     videos: [] as File[],
//   });

//   const [error, setError] = useState("");

//   const handleChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
//   ) => setForm({ ...form, [e.target.name]: e.target.value });

//   const handleFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
//     if (e.target.files) {
//       setForm({ ...form, [e.target.name]: Array.from(e.target.files) });
//     }
//   };

//   const isFormValid = () => {
//     return (
//       form.name && form.department && form.summary && form.problem &&
//       form.currentSituation && form.rootCause && form.solution &&
//       form.benefits && form.estimatedTime && form.photos.length > 0
//     );
//   };

//   const handleSubmit = () => {
//     if (!isFormValid()) {
//       setError("⚠ Please fill all mandatory fields and upload at least one photo.");
//       window.scrollTo({ top: 0, behavior: 'smooth' });
//       return;
//     }
//     setError("");
//     alert("Kaizen Submitted Successfully 🎉");
//     console.log("Submitted Kaizen →", form);
//   };

//   return (
//     <div className="min-h-screen bg-[#F8FAFC] pt-24 pb-12 px-4 sm:px-6 transition-all duration-300 md:pl-72">
//       <div className="max-w-4xl mx-auto">
        
//         {/* Header Section */}
//         <div className="text-center mb-8">
//           <div className="inline-flex items-center justify-center p-3 bg-blue-100 text-blue-600 rounded-2xl mb-4">
//             <BadgePlus size={32} />
//           </div>
//           <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
//             Kaizen Submission
//           </h1>
//           <p className="text-gray-500 mt-2">Continuous improvement starts with your ideas.</p>
//         </div>

//         {error && (
//           <div className="mb-6 flex items-center gap-3 bg-red-50 border border-red-100 text-red-700 px-4 py-3 rounded-xl animate-in fade-in slide-in-from-top-2">
//             <Info size={18} />
//             <p className="text-sm font-semibold">{error}</p>
//           </div>
//         )}

//         <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
//           <div className="p-8 sm:p-10 space-y-8">
            
//             {/* Form Grid */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
              
//               {/* SECTION: BASIC INFO */}
//               <div className="space-y-6">
//                 <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest flex items-center gap-2">
//                   <ClipboardList size={16}/> Basic Information
//                 </h2>
                
//                 <Field label="Employee Name" required>
//                   <input name="name" onChange={handleChange} placeholder="Full Name" className={inputStyles} />
//                 </Field>

//                 <Field label="Department" required>
//                   <select name="department" onChange={handleChange} className={inputStyles}>
//                     <option value="">Select Department</option>
//                     <option>Production</option>
//                     <option>Quality</option>
//                     <option>Maintenance</option>
//                     <option>Store</option>
//                     <option>HR</option>
//                   </select>
//                 </Field>

//                 <Field label="Short Summary" required>
//                   <input name="summary" onChange={handleChange} placeholder="The 'What' of your idea" className={inputStyles} />
//                 </Field>

//                 <Field label="Current Situation" required>
//                   <textarea name="currentSituation" rows={3} onChange={handleChange} placeholder="Describe how things are done now..." className={inputStyles} />
//                 </Field>
//               </div>

//               {/* SECTION: THE IMPROVEMENT */}
//               <div className="space-y-6">
//                 <h2 className="text-sm font-bold text-emerald-600 uppercase tracking-widest flex items-center gap-2">
//                   <Lightbulb size={16}/> Improvement Details
//                 </h2>

//                 <Field label="Root Cause" required>
//                   <textarea name="rootCause" rows={2} onChange={handleChange} placeholder="Why is this happening?" className={inputStyles} />
//                 </Field>

//                 <Field label="Improvement Idea" required>
//                   <textarea name="solution" rows={2} onChange={handleChange} placeholder="Detailed suggestion..." className={inputStyles} />
//                 </Field>

//                 <Field label="Expected Benefits" required>
//                   <textarea name="benefits" rows={2} onChange={handleChange} placeholder="Impact on Safety/Quality/Cost..." className={inputStyles} />
//                 </Field>

//                 <div className="grid grid-cols-2 gap-4">
//                   <Field label="Est. Time" required>
//                     <input name="estimatedTime" onChange={handleChange} placeholder="e.g. 2 Days" className={inputStyles} />
//                   </Field>
//                 </div>
//               </div>
//             </div>

//             {/* SECTION: MEDIA UPLOAD */}
//             <div className="pt-6 border-t border-gray-100">
//               <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">Visual Proof & Documentation</h2>
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//                 <div className="relative group">
//                   <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-200 rounded-2xl cursor-pointer bg-gray-50 group-hover:bg-blue-50 group-hover:border-blue-200 transition-all">
//                     <Camera className="text-gray-400 group-hover:text-blue-500 mb-2" />
//                     <span className="text-xs font-bold text-gray-500 group-hover:text-blue-600">
//                       {form.photos.length > 0 ? `${form.photos.length} Photos selected` : "Upload Photos *"}
//                     </span>
//                     <input name="photos" type="file" multiple accept="image/*" onChange={handleFiles} className="hidden" />
//                   </label>
//                 </div>

//                 <div className="relative group">
//                   <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-200 rounded-2xl cursor-pointer bg-gray-50 group-hover:bg-amber-50 group-hover:border-amber-200 transition-all">
//                     <Film className="text-gray-400 group-hover:text-amber-500 mb-2" />
//                     <span className="text-xs font-bold text-gray-500 group-hover:text-amber-600">
//                       {form.videos.length > 0 ? `${form.videos.length} Videos selected` : "Upload Videos (Optional)"}
//                     </span>
//                     <input name="videos" type="file" multiple accept="video/*" onChange={handleFiles} className="hidden" />
//                   </label>
//                 </div>
//               </div>
//             </div>

//             {/* SUBMIT */}
//             <div className="pt-4 flex flex-col  items-center">
//               <button
//                 onClick={handleSubmit}
//                 className="md:w-1/2 w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2  rounded-2xl transition-all text-lg shadow-lg shadow-blue-100 flex items-center justify-center gap-2 group active:scale-[0.98]"
//               >
//                 Submit Idea <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
//               </button>
//               <p className="text-center text-xs text-gray-400 mt-4 italic">
//                 By submitting, you agree that this Kaizen idea is your original contribution.
//               </p>
//             </div>

//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// /** Styling & Components */
// const inputStyles = `
//   w-full bg-gray-50 border border-gray-100 rounded-xl p-3 mt-1.5 
//   outline-none focus:ring-4 focus:ring-blue-50 focus:bg-white 
//   focus:border-blue-400 transition-all duration-200 placeholder:text-gray-400 text-gray-700 text-sm
// `;

// function Field({ label, children, required }: any) {
//   return (
//     <div className="flex flex-col">
//       <label className="text-xs font-bold text-gray-500 ml-1 uppercase tracking-wide flex items-center gap-1">
//         {label} {required && <span className="text-red-400">*</span>}
//       </label>
//       {children}
//     </div>
//   );
// }

// export default TradersPage;





import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { BadgePlus, Send, Camera, Film, Info, ClipboardList, Lightbulb } from 'lucide-react';
import { submitKaizen } from "../../../../services/kaizenService"; // <-- added

export const Route = createFileRoute("/app/AppLayout/traders/")({
  component: TradersPage,
});

function TradersPage() {
  const [form, setForm] = useState({
    name: "",
    department: "",
    summary: "",
    problem: "",
    currentSituation: "",
    rootCause: "",
    solution: "",
    benefits: "",
    estimatedTime: "",
    photos: [] as File[],
    videos: [] as File[],
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setForm({ ...form, [e.target.name]: Array.from(e.target.files) });
    }
  };

  const isFormValid = () =>
    form.name &&
    form.department &&
    form.summary &&
    form.problem &&
    form.currentSituation &&
    form.rootCause &&
    form.solution &&
    form.benefits &&
    form.estimatedTime &&
    form.photos.length > 0;

  const handleSubmit = async () => {
    if (!isFormValid()) {
      setError("⚠ Please fill all mandatory fields and upload at least one photo.");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setError("");
    setLoading(true);

    const response = await submitKaizen(form); // <-- sending to service

    setLoading(false);
    alert("Kaizen Submitted Successfully 🎉 (Saved in Mock API)");
    console.log("Stored kaizen:", response);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] pt-24 pb-12 px-4 sm:px-6 transition-all duration-300 md:pl-72">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center p-3 bg-blue-100 text-blue-600 rounded-2xl mb-4">
            <BadgePlus size={32} />
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            Kaizen Submission
          </h1>
          <p className="text-gray-500 mt-2">Continuous improvement starts with your ideas.</p>
        </div>

        {error && (
          <div className="mb-6 flex items-center gap-3 bg-red-50 border border-red-100 text-red-700 px-4 py-3 rounded-xl animate-in fade-in">
            <Info size={18}/><p className="text-sm font-semibold">{error}</p>
          </div>
        )}

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-8 sm:p-10 space-y-8">

            {/* GRID SECTION - UI NO CHANGES */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">

              <div className="space-y-6">
                <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest flex items-center gap-2">
                  <ClipboardList size={16}/> Basic Information
                </h2>

                <Field label="Employee Name" required>
                  <input name="name" onChange={handleChange} placeholder="Full Name" className={inputStyles}/>
                </Field>

                <Field label="Department" required>
                  <select name="department" onChange={handleChange} className={inputStyles}>
                    <option value="">Select Department</option>
                    <option>Production</option>
                    <option>Quality</option>
                    <option>Maintenance</option>
                    <option>Store</option>
                    <option>HR</option>
                  </select>
                </Field>

                <Field label="Short Summary" required>
                  <input name="summary" onChange={handleChange} placeholder="The 'What' of your idea" className={inputStyles}/>
                </Field>

                <Field label="Current Situation" required>
                  <textarea name="currentSituation" rows={3} onChange={handleChange} placeholder="Describe how things are done now..." className={inputStyles}/>
                </Field>
              </div>

              <div className="space-y-6">
                <h2 className="text-sm font-bold text-emerald-600 uppercase tracking-widest flex items-center gap-2">
                  <Lightbulb size={16}/> Improvement Details
                </h2>

                <Field label="Root Cause" required>
                  <textarea name="rootCause" rows={2} onChange={handleChange} placeholder="Why is this happening?" className={inputStyles}/>
                </Field>

                <Field label="Improvement Idea" required>
                  <textarea name="solution" rows={2} onChange={handleChange} placeholder="Detailed suggestion..." className={inputStyles}/>
                </Field>

                <Field label="Expected Benefits" required>
                  <textarea name="benefits" rows={2} onChange={handleChange} placeholder="Impact on Safety/Quality/Cost..." className={inputStyles}/>
                </Field>

                <div className="grid grid-cols-2 gap-4">
                  <Field label="Est. Time" required>
                    <input name="estimatedTime" onChange={handleChange} placeholder="e.g. 2 Days" className={inputStyles}/>
                  </Field>
                </div>
              </div>
            </div>

            {/* UPLOAD SECTION */}
            <div className="pt-6 border-t border-gray-100">
              <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">
                Visual Proof & Documentation
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Photos */}
                <div className="relative group">
                  <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-2xl cursor-pointer bg-gray-50 group-hover:bg-blue-50">
                    <Camera className="text-gray-400 group-hover:text-blue-500 mb-2"/>
                    <span className="text-xs font-bold text-gray-500 group-hover:text-blue-600">
                      {form.photos.length>0 ? `${form.photos.length} Photos selected` : "Upload Photos *"}
                    </span>
                    <input name="photos" type="file" multiple accept="image/*" onChange={handleFiles} className="hidden"/>
                  </label>
                </div>

                {/* Videos */}
                <div className="relative group">
                  <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-2xl cursor-pointer bg-gray-50 group-hover:bg-amber-50">
                    <Film className="text-gray-400 group-hover:text-amber-500 mb-2"/>
                    <span className="text-xs font-bold text-gray-500 group-hover:text-amber-600">
                      {form.videos.length>0?`${form.videos.length} Videos selected`:"Upload Videos (Optional)"}
                    </span>
                    <input name="videos" type="file" multiple accept="video/*" onChange={handleFiles} className="hidden"/>
                  </label>
                </div>
              </div>
            </div>

            {/* SUBMIT BUTTON */}
            <div className="pt-4 flex flex-col items-center">
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="md:w-1/2 w-full bg-blue-600 hover:bg-blue-700
                  text-white font-bold py-2 rounded-2xl transition-all text-lg shadow-lg
                  flex items-center justify-center gap-2 group active:scale-[0.98]"
              >
                {loading ? "Submitting..." : "Submit Idea"} 
                <Send size={20}/>
              </button>
              <p className="text-center text-xs text-gray-400 mt-4 italic">
                By submitting, you confirm this improvement is your original idea.
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

/********** Component & Inputs Styling **********/
const inputStyles = `
  w-full bg-gray-50 border border-gray-100 rounded-xl p-3 mt-1.5 
  outline-none focus:ring-4 focus:ring-blue-50 focus:bg-white 
  focus:border-blue-400 transition-all duration-200 placeholder:text-gray-400 text-gray-700 text-sm
`;

function Field({ label, children, required }: any) {
  return (
    <div className="flex flex-col">
      <label className="text-xs font-bold text-gray-500 ml-1 uppercase tracking-wide flex items-center gap-1">
        {label} {required && <span className="text-red-400">*</span>}
      </label>
      {children}
    </div>
  );
}

export default TradersPage;
