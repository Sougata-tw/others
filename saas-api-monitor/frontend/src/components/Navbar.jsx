import { useContext, useEffect, useState, useRef } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function Navbar() {
  const { user, setUser, logout } = useContext(AuthContext);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const adminRoutes = [
    {
      name: "Dashboard",
      path: "/admin/dashboard"
    },
    {
      name: "Billing",
      path: "/admin/billing"
    },
    {
      name: "Plans",
      path: "/admin/plans"
    }
  ];

  const userRoutes = [
    {
      name: "Dashboard",
      path: "/dashboard"
    },
    {
      name: "Api Keys",
      path: "/keysApi"
    },
    {
      name: "Billing",
      path: "/billing"
    }
  ];

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, [setUser]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    logout();
    setIsDropdownOpen(false);
  };

  const routes = user?.role === "admin" ? adminRoutes : userRoutes;
  const firstName = user?.name?.split(" ")[0] || "User";

  return (
    <div className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center shadow-lg">
      <div className="flex space-x-6">
        {routes.map((route, index) => (
          <Link
            key={route.path}
            to={route.path}
            className={`hover:text-gray-300 transition-colors duration-200 ${
              index === 0 ? "font-semibold" : ""
            }`}
          >
            {route.name}
          </Link>
        ))}
      </div>

      <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          className="flex items-center space-x-2 hover:text-gray-300 transition-colors duration-200 focus:outline-none"
        >
          <span>Welcome {firstName}</span>
          <svg
            className={`w-4 h-4 transition-transform duration-200 ${
              isDropdownOpen ? "rotate-180" : ""
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>

        {isDropdownOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-gray-800 rounded-lg shadow-xl border border-gray-700 overflow-hidden z-50">
            <div className="py-2">
              <div className="px-4 py-3 border-b border-gray-700 flex gap-2">
                <div className="text-sm font-semibold capitalize mt-1">Role: </div>
                <div className="text-sm font-semibold capitalize mt-1">
                  {user?.role || "User"}
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-3 text-sm text-red-400 hover:bg-gray-700 transition-colors duration-200 flex items-center space-x-2"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                  />
                </svg>
                <span>Logout</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
