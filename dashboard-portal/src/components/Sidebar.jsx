import { 
  Users, 
  Settings, 
  PieChart, 
  Factory, 
  TrendingUp, 
  RefreshCcw, 
  Truck, 
  LogOut, 
  LayoutDashboard,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { twMerge } from 'tailwind-merge';

const icons = {
  1: Users,
  2: Settings,
  3: PieChart,
  4: Factory,
  5: TrendingUp,
  6: RefreshCcw,
  7: Truck
};

export default function Sidebar({ dashboards, activeDashboardId, onSelect, isOpen, setIsOpen }) {
  const { logout } = useAuth();
  
  return (
    <aside 
      className={twMerge(
        "flex flex-col h-screen fixed inset-y-0 left-0 bg-blue-900 border-r border-blue-800 transition-all duration-300 z-30",
        isOpen ? "w-64" : "w-20"
      )}
    >
      <div className="flex items-center justify-between h-16 px-4 border-b border-blue-800">
        <div className="flex items-center">
          <div className="bg-blue-600 p-1.5 rounded-lg flex items-center justify-center min-w-8">
            <LayoutDashboard className="h-5 w-5 text-white" />
          </div>
          {isOpen && (
            <span className="ml-3 font-semibold text-lg text-white truncate transition-opacity duration-300">
              Enterprise Portal
            </span>
          )}
        </div>
      </div>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="absolute -right-3 top-20 bg-blue-600 border border-blue-500 rounded-full p-1 text-white hover:bg-blue-500 shadow-md transition-all z-40 hidden md:block" 
      >
        {isOpen ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
      </button>

      <div className="flex-1 px-3 py-6 overflow-y-auto overflow-x-hidden space-y-1">
        <div className="mb-4 px-2">
          {isOpen ? (
            <h3 className="text-xs font-semibold text-blue-300 uppercase tracking-wider">
              Dashboards
            </h3>
          ) : (
            <div className="w-full h-px bg-blue-800"></div>
          )}
        </div>
        {dashboards.map((dashboard) => {
          const Icon = icons[dashboard.id] || LayoutDashboard;
          const isActive = activeDashboardId === dashboard.id;
          
          return (
            <button
              key={dashboard.id}
              onClick={() => onSelect(dashboard.id)}
              className={twMerge(
                "w-full flex items-center p-2 rounded-xl transition-all group relative",
                isActive 
                  ? "bg-blue-800/80 text-white font-medium" 
                  : "text-blue-200 hover:bg-blue-800/50 hover:text-white"
              )}
            >
              <div className={twMerge(
                "flex-shrink-0 p-1.5 rounded-lg",
                isActive ? "bg-blue-600 text-white shadow-sm" : "text-blue-300 group-hover:text-blue-200"
              )}>
                <Icon className="h-5 w-5" />
              </div>
              
              {isOpen && (
                <span className="ml-3 text-sm text-left truncate transition-opacity duration-300">
                  {dashboard.name}
                </span>
              )}

              {/* Tooltip for collapsed state */}
              {!isOpen && (
                <div className="absolute left-full rounded-md px-2 py-1 ml-2 bg-slate-900 text-xs text-white invisible opacity-0 -translate-x-3 transition-all group-hover:visible group-hover:opacity-100 group-hover:translate-x-0 z-50 whitespace-nowrap">
                  {dashboard.name}
                </div>
              )}
            </button>
          );
        })}
      </div>

      <div className="p-4 border-t border-blue-800">
        <button
          onClick={logout}
          className={twMerge(
            "w-full flex items-center p-2 rounded-xl text-blue-200 hover:bg-blue-800/80 hover:text-white transition-all group",
            !isOpen && "justify-center"
          )}
        >
          <div className="flex-shrink-0 text-blue-300 group-hover:text-red-400 p-1.5 transition-colors">
            <LogOut className="h-5 w-5" />
          </div>
          {isOpen && (
            <span className="ml-3 text-sm font-medium transition-opacity duration-300">
              Logout
            </span>
          )}
          {!isOpen && (
            <div className="absolute left-full rounded-md px-2 py-1 ml-2 bg-slate-900 text-xs text-white invisible opacity-0 -translate-x-3 transition-all group-hover:visible group-hover:opacity-100 group-hover:translate-x-0 z-50 whitespace-nowrap">
              Logout
            </div>
          )}
        </button>
      </div>
    </aside>
  );
}
