import { Bell } from "lucide-react";

export default function TopHeader() {
  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-[#1a1625] border-b border-gray-200 dark:border-[#2a2a35] px-6 py-4">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-indigo-600 text-white flex items-center justify-center font-bold text-sm">
            R
          </div>
          <h1 className="text-lg font-bold tracking-tight text-gray-900 dark:text-white">
            RCS Enterprise Platform
          </h1>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-4">
          <button className="relative p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            <Bell className="w-5 h-5 text-gray-600 dark:text-gray-300" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
          </button>

          <div className="w-9 h-9 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-sm font-semibold text-gray-700 dark:text-white">
            SA
          </div>
        </div>

      </div>
    </header>
  );
}
