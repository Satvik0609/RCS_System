import { Outlet } from "react-router-dom";
import TopHeader from "./TopHeader";
import Sidebar from "./Sidebar";

export default function AppLayout() {
  return (
    <div className="flex h-screen bg-background-light dark:bg-background-dark text-gray-900 dark:text-white overflow-hidden">
      
      {/* Sidebar (fixed height, no scroll bleed) */}
      <Sidebar />

      {/* Main Area */}
      <div className="flex flex-col flex-1 h-full overflow-hidden">
        
        {/* Top Header */}
        <TopHeader />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6 md:p-10 bg-background-light dark:bg-background-dark">
          <Outlet />
        </main>

      </div>
    </div>
  );
}
