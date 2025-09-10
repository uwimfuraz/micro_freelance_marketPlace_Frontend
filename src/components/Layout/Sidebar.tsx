import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useLocation } from "react-router-dom";
import {
  Home,
  Search,
  Briefcase,
  MessageCircle,
  DollarSign,
  User,
  Settings,
  FileText,
  Users,
  BarChart3,
  Plus,
  Eye,
  X,
  UserCheck,
  HelpCircle,
} from "lucide-react";
import { RootState } from "../../store";
import { AuthState } from "../../store/slices/authSlice"; // FIXED: Import AuthState
import { setSidebarOpen } from "../../store/slices/uiSlice";
import { cn } from "../../lib/utils";

const Sidebar: React.FC = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  // FIXED: Explicitly type the selector's return to AuthState
  const { user } = useSelector((state: RootState) => state.auth as AuthState);
  const { sidebarOpen } = useSelector((state: RootState) => state.ui);

  const navigation = [
    { name: "Dashboard", href: "/dashboard", icon: Home },
    ...(user?.role === "freelancer"
      ? [
          { name: "Browse Tasks", href: "/browse", icon: Search },
          { name: "My Bids", href: "/my-bids", icon: FileText },
          { name: "Active Projects", href: "/projects", icon: Briefcase },
        ]
      : []),
    ...(user?.role === "client"
      ? [
          { name: "Post Task", href: "/post-task", icon: Plus },
          { name: "My Tasks", href: "/my-tasks", icon: Briefcase },
          { name: "Browse Freelancers", href: "/freelancers", icon: Users },
        ]
      : []),
    { name: "Profile", href: "/profile", icon: User },
    ...(user?.role === "admin"
      ? [
          { name: "User Management", href: "/admin/users", icon: UserCheck },
          { name: "Task Management", href: "/admin/tasks", icon: Eye },
        ]
      : []),
  ];

  const closeSidebar = () => {
    dispatch(setSidebarOpen(false));
  };

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden bg-gray-600 bg-opacity-50"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar */}
      <div
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200 lg:hidden">
            <span className="text-lg font-semibold text-gray-900">Menu</span>
            <button
              onClick={closeSidebar}
              className="p-2 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={closeSidebar}
                  className={cn(
                    "flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-colors",
                    isActive
                      ? "bg-teal-50 text-teal-800 border-r-2 border-teal-700"
                      : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                  )}
                >
                  <item.icon
                    className={cn(
                      "mr-3 h-5 w-5",
                      isActive ? "text-teal-700" : "text-gray-400"
                    )}
                  />
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* User info */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex items-center space-x-3">
              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt={`${user.firstName} ${user.lastName}`}
                  className="h-10 w-10 rounded-full object-cover"
                />
              ) : (
                <div className="h-10 w-10 bg-teal-700 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-medium">
                    {user?.firstName?.[0]?.toUpperCase()}
                    {user?.lastName?.[0]?.toUpperCase()}
                  </span>
                </div>
              )}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {user?.firstName} {user?.lastName}
                </p>
                <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
