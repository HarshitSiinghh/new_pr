




// import { Link, useLocation } from "@tanstack/react-router";
// import { XMarkIcon } from "@heroicons/react/24/outline";
// import {
//   LayoutDashboardIcon,
//   Users,
//   BadgePlus,
//   AudioLines,
// } from "lucide-react";

// import useStore from "@/routes/app/AppLayout/store/store";


// export default function Sidebar() {
//   const { sidebarOpen, toggleSidebar } = useStore();
//   const location = useLocation();
//   const currentPath = location.pathname;

//   const links = [
//     { name: "See My Task", url: "/app/", icon: LayoutDashboardIcon },
//     { name: "Users", url: "/app/AppLayout/users", icon: Users },
//     { name: "Add Kaizen", url: "/app/AppLayout/traders", icon: BadgePlus },
//     { name: "Track Kaizen", url: "/app/AppLayout/brokers", icon: AudioLines },
//   ];

//   return (
//     <>
// \
//       <div
//         onClick={toggleSidebar}
//         className={`fixed inset-0 bg-black/50 z-[1010] md:hidden transition-opacity duration-300 ${
//           sidebarOpen ? "opacity-100 visible" : "opacity-0 invisible"
//         }`}
//       />

//       <aside
//         className={`fixed top-0 left-0 z-[1020] h-full w-64 bg-white shadow-xl transition-transform duration-300 ease-in-out
//           ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} 
//           md:translate-x-0 border-r border-gray-100`}
//       >
 
//         <div className="h-16 flex items-center justify-between px-6 border-b">
//           <span className="font-bold text-xl text-blue-600">User Panel</span>
//           <button onClick={toggleSidebar} className="md:hidden p-1">
//             <XMarkIcon className="w-6 h-6 text-gray-500" />
//           </button>
//         </div>

//         <nav className="mt-6 flex flex-col gap-2 px-4">
//           {links.map((link) => {
//             const isActive = currentPath === link.url;
//             return (
//               <Link
//                 key={link.url}
//                 to={link.url}
//                 onClick={() => window.innerWidth < 768 && toggleSidebar()}
//                 className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
//                   isActive
//                     ? "bg-blue-600 text-white shadow-md shadow-blue-200"
//                     : "text-gray-600 hover:bg-gray-50 hover:text-blue-600"
//                 }`}
//               >
//                 <link.icon className="w-5 h-5" />
//                 <span>{link.name}</span>
//               </Link>
//             );
//           })}
//         </nav>
//       </aside>
//     </>
//   );
// }







import { Link, useLocation } from "@tanstack/react-router";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { LayoutDashboardIcon, Users, BadgePlus, AudioLines } from "lucide-react";
import useStore from "@/routes/app/AppLayout/store/store";

export default function Sidebar() {
  const { sidebarOpen, toggleSidebar } = useStore();
  const location = useLocation();
  const currentPath = location.pathname;

  const links = [
    { name: "See My Task", url: "/app/", icon: LayoutDashboardIcon },
    { name: "Users", url: "/app/AppLayout/users", icon: Users },
    { name: "Add Kaizen", url: "/app/AppLayout/traders", icon: BadgePlus },
    { name: "Track Kaizen", url: "/app/AppLayout/brokers", icon: AudioLines },
  ];

  return (
    <>
      {/* Overlay for mobile */}
      <div
        onClick={toggleSidebar}
        className={`fixed inset-0 bg-black/40 z-[900] md:hidden transition duration-300 ${
          sidebarOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      />

      <aside
        className={`fixed top-0 left-0 z-[1000] h-full w-64 bg-white shadow-xl border-r transition-transform duration-300
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} 
        md:translate-x-0 `}
      >
        <div className="h-16 flex items-center justify-between px-6 border-b">
          <span className="font-bold text-xl text-blue-600">User Panel</span>
          <button onClick={toggleSidebar} className="md:hidden p-1">
            <XMarkIcon className="w-6 h-6 text-gray-500" />
          </button>
        </div>

        <nav className="mt-6 flex flex-col gap-2 px-4">
          {links.map(link => {
            const active = currentPath === link.url;
            return (
              <Link
                key={link.url}
                to={link.url}
                onClick={() => window.innerWidth < 768 && toggleSidebar()}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all 
                ${active ? "bg-blue-600 text-white shadow-md" : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"}`}
              >
                <link.icon className="w-5 h-5" />
                {link.name}
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
