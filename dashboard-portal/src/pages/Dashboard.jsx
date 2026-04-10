import { useState, useMemo } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import DashboardViewer from '../components/DashboardViewer';
import { dashboards as initialDashboards } from '../config/dashboards';
import { twMerge } from 'tailwind-merge';

export default function Dashboard() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeDashboardId, setActiveDashboardId] = useState(initialDashboards[0]?.id || null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDashboards = useMemo(() => {
    if (!searchQuery.trim()) return initialDashboards;
    return initialDashboards.filter(d => 
      d.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const activeDashboard = useMemo(() => {
    return initialDashboards.find(d => d.id === activeDashboardId) || filteredDashboards[0];
  }, [activeDashboardId, filteredDashboards]);

  // Handle when filtering removes the currently selected item
  if (activeDashboardId && !initialDashboards.find(d => d.id === activeDashboardId)) {
    setActiveDashboardId(filteredDashboards[0]?.id || null);
  }

  return (
    <div className="flex h-screen bg-slate-100 dark:bg-slate-950 overflow-hidden font-sans">
      <Sidebar 
        dashboards={filteredDashboards}
        activeDashboardId={activeDashboard?.id}
        onSelect={setActiveDashboardId}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />
      
      <div 
        className={twMerge(
          "flex-1 flex flex-col transition-all duration-300",
          isSidebarOpen ? "md:ml-64 ml-0" : "md:ml-20 ml-0"
        )}
      >
        <Navbar 
          onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)} 
          onSearch={setSearchQuery}
        />
        
        {/* Main Content Area */}
        <main className="flex-1 overflow-hidden bg-slate-100 dark:bg-slate-950 transition-colors flex flex-col pt-0">
          <DashboardViewer dashboard={activeDashboard} />
        </main>
      </div>

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-20 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
}
