import { NavLink } from "react-router-dom";

export default function Sidebar() {
  const linkBase =
    "flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-colors";

  const activeLink =
    "bg-indigo-50 text-indigo-600 font-semibold";

  const inactiveLink =
    "text-gray-600 hover:bg-gray-100";

  return (
    <aside className="w-64 bg-white border-r border-gray-200 p-4 flex flex-col gap-2">
      
      {/* Sidebar Title */}
      <div className="mb-4 px-2">
        <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
          Campaigns
        </h2>
      </div>

      {/* Campaign Setup */}
      <NavLink
        to="/campaign/details"
        className={({ isActive }) =>
          `${linkBase} ${isActive ? activeLink : inactiveLink}`
        }
      >
        Campaign Setup
      </NavLink>

      {/* Analytics */}
      <NavLink
        to="/analytics"
        className={({ isActive }) =>
          `${linkBase} ${isActive ? activeLink : inactiveLink}`
        }
      >
        Analytics
      </NavLink>

    </aside>
  );
}
