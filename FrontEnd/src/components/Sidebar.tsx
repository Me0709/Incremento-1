import { Link, useLocation } from "react-router-dom";
import { Home, Package, FileBarChart, Settings } from "lucide-react";

function Sidebar() {
  const location = useLocation();

  const menuItems = [
    { path: "/equipment", label: "Equipos", icon: <Package size={20} /> },
    { path: "/reports", label: "Reportes", icon: <FileBarChart size={20} /> },
    { path: "/settings", label: "Configuración", icon: <Settings size={20} /> },
  ];

  return (
    <aside className="w-64 h-screen fixed left-0 top-0 bg-white shadow-lg flex flex-col border-r border-gray-200">
      <div className="p-6 text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-md">
        Inventario
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`flex items-center gap-3 px-4 py-2 rounded-lg transition 
                  ${
                    location.pathname === item.path
                      ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-md"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
              >
                {item.icon}
                <span className="font-medium">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;
