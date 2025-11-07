import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md p-5 flex flex-col justify-between">
        <div>
          <h2 className="text-xl font-bold mb-8 text-blue-600">
            SuperCMS Panel
          </h2>

          <nav className="space-y-2">
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                `block px-3 py-2 rounded-md ${
                  isActive ? "bg-blue-100 text-blue-700" : "text-gray-700"
                }`
              }
            >
              🏠 Inicio
            </NavLink>

            <NavLink
              to="/dashboard/eventos"
              className={({ isActive }) =>
                `block px-3 py-2 rounded-md ${
                  isActive ? "bg-blue-100 text-blue-700" : "text-gray-700"
                }`
              }
            >
              🎟️ Eventos
            </NavLink>

            <NavLink
              to="/dashboard/admins"
              className={({ isActive }) =>
                `block px-3 py-2 rounded-md ${
                  isActive ? "bg-blue-100 text-blue-700" : "text-gray-700"
                }`
              }
            >
              👤 Admins
            </NavLink>
          </nav>
        </div>

        <div>
          <hr className="my-4" />
          <p className="text-sm text-gray-500 mb-2">{user?.email}</p>
          <button
            onClick={handleLogout}
            className="w-full bg-red-500 text-white py-2 rounded-md"
          >
            Cerrar sesión
          </button>
        </div>
      </aside>

      {/* Contenido principal */}
      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  );
}
