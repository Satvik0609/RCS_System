import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r p-4 space-y-2">
      <NavLink className="block p-2 rounded hover:bg-gray-100" to="/campaign/details">
        Campaign Setup
      </NavLink>
      <NavLink className="block p-2 rounded hover:bg-gray-100" to="/analytics">
        Analytics
      </NavLink>
    </aside>
  );
}
