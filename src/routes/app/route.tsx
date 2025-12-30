import { Outlet, createFileRoute } from "@tanstack/react-router";
import Sidebar from "./AppLayout/layout/-components/Sidebar";
import Navbar from "./AppLayout/layout/-components/Navbar";

import "../../App.css"


export const Route = createFileRoute("/app")({
  component: AppLayout,
});

function AppLayout() {
  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
            {/* Sidebar */}
            <Sidebar />
    
            {/* Main content area */}
            <div className="flex-1 flex flex-col min-h-0">
              {/* Navbar */}
              <Navbar />
    
              {/* Content */}
              <main className="flex-1 overflow-auto py-6 px-4 sm:px-6 lg:px-4">
                <div className="max-w-[1440px] mx-auto w-full">
                  <Outlet />
                </div>
              </main>
            </div>
          </div>
  );
}
