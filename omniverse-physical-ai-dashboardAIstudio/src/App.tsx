import React, { useState, useEffect } from 'react';
import { 
  Home, 
  Factory, 
  Warehouse, 
  Stethoscope, 
  Tractor, 
  Settings, 
  Activity, 
  Box, 
  Cpu, 
  Network 
} from 'lucide-react';
import { DashboardOverview } from './components/DashboardOverview';
import { IndustryView } from './components/IndustryView';
import { industries } from './data/mockData';
import { cn } from './lib/utils';
import { motion } from 'motion/react';

const Logo = () => (
  <svg width="24" height="24" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" className="text-blue-500">
    <path fill="currentColor" d="M255.563 22.094c-126.81 0-229.594 102.784-229.594 229.594 0 25.4 4.132 49.846 11.75 72.687 40.154-24.203 76.02-41.17 107.56-52.03-35.752 5.615-66.405 23.66-109.843 4 31.552-27.765 87.682-65.842 138.532-71.658 26.58-21.615 68.113-43.962 89.655-37.28 30.492-26.873 67.982-61.093 108.125-85.75 10.667 16.156 17.124 35.94 12.563 57.874-80.37 20.205-61.692 148.928 13.468 67.44 6.348 13.064 9.41 26.665 9.095 41.436-32.675 33.83-66.97 63.026-101.938 87.906.466 23.99-5.605 52.915-19 84.813-5.635 13.42-7.33 36.406 22.875 53.97 101.14-24.012 176.375-114.924 176.375-223.408 0-126.81-102.815-229.593-229.625-229.593zm3.312 164.375c-17.835 2.22-32.794 9.046-45.844 18.968 12.083-.036 25.612 2.882 37.5 6.156 6.208-6.698 10.236-18.52 8.345-25.125z"/>
  </svg>
);

const navItems = [
  { id: 'overview', name: 'Overview', icon: Home },
  { id: 'manufacturing', name: 'Manufacturing', icon: Factory },
  { id: 'logistics', name: 'Logistics', icon: Warehouse },
  { id: 'healthcare', name: 'Healthcare', icon: Stethoscope },
  { id: 'agriculture', name: 'Agriculture', icon: Tractor },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setIsSidebarOpen(false);
      } else {
        setIsSidebarOpen(true);
      }
    };
    // Initial check
    handleResize();

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const renderContent = () => {
    if (activeTab === 'overview') {
      return <DashboardOverview />;
    }
    const industry = industries.find(i => i.id === activeTab);
    return industry ? <IndustryView industry={industry} /> : null;
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[#0A0B0E] text-[#E0E6ED] font-sans select-none">
      
      {/* Top Header */}
      <header className="h-16 border-b border-[#1F2937] bg-[#111827] flex items-center justify-between px-4 md:px-6 shrink-0 z-50">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="brand-container bg-[#1E293B] p-1.5 rounded cursor-pointer hover:bg-slate-700 transition"
            aria-label="Toggle Sidebar"
          >
            <Logo />
          </button>
          <div className="flex flex-col text-left">
            <h1 className="text-xs md:text-sm font-bold text-white tracking-wider uppercase">Omniverse Physical AI</h1>
            <div className="hidden sm:flex items-center gap-2 text-[9px] text-blue-400 font-mono tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
              NUCLEUS CONNECTED | PHYSX 5.1 ACTIVE
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-4 md:gap-6 text-xs">
           <div className="hidden md:flex flex-col items-end">
              <span className="text-[#94A3B8] uppercase text-[9px] font-bold">Simulation State</span>
              <span className="text-white font-mono font-bold">EPISODE 1,402,298</span>
           </div>
           <div className="hidden lg:flex flex-col items-end">
              <span className="text-[#94A3B8] uppercase text-[9px] font-bold">Inference Latency</span>
              <span className="text-green-400 font-mono font-bold">4.2ms (TensorRT)</span>
           </div>
           <button className="bg-blue-600 hover:bg-blue-500 text-white px-3 md:px-4 py-2 rounded text-[10px] md:text-xs font-bold transition-colors uppercase tracking-widest whitespace-nowrap">
             Deploy <span className="hidden sm:inline">to Edge</span>
           </button>
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden relative">
        {/* Mobile Overlay */}
        {isSidebarOpen && (
          <div 
            className="fixed inset-0 top-16 bg-black/60 z-30 md:hidden" 
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside className={cn(
          "w-64 border-r border-[#1F2937] bg-[#0F172A] flex flex-col shrink-0 absolute md:relative h-full z-40 transition-transform duration-300 left-0",
          isSidebarOpen ? "translate-x-0" : "-translate-x-full absolute"
        )}>
          <nav className="flex-1 p-3 md:p-4 space-y-1 overflow-y-auto mt-2">
            <div className="text-[10px] font-bold text-[#94A3B8] mb-3 ml-2 uppercase tracking-wider">Dashboards</div>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    if (window.innerWidth < 768) setIsSidebarOpen(false);
                  }}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all relative overflow-hidden",
                    isActive 
                      ? "text-blue-400 bg-blue-600/20 border border-blue-500/50" 
                      : "text-slate-400 hover:text-white hover:bg-slate-800 border border-transparent"
                  )}
                >
                  {isActive && (
                    <motion.div 
                      layoutId="active-nav"
                      className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500 rounded-r-full"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  <Icon className={cn("w-4 h-4", isActive ? "text-blue-500" : "text-slate-500")} />
                  {item.name}
                </button>
              )
            })}

            <div className="text-[10px] font-bold text-[#94A3B8] mt-8 mb-3 ml-2 uppercase tracking-wider">System</div>
            {[
              { id: 'nucleus', name: 'Nucleus Connect', icon: Network },
              { id: 'hardware', name: 'Edge Devices', icon: Cpu },
              { id: 'assets', name: 'Asset Library', icon: Box },
              { id: 'settings', name: 'Settings', icon: Settings },
            ].map(item => (
              <button
                key={item.id}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white hover:bg-slate-800 transition-colors border border-transparent"
              >
                <item.icon className="w-4 h-4 text-slate-500" />
                {item.name}
              </button>
            ))}
          </nav>
          
          <div className="p-4 border-t border-[#1F2937] bg-[#111827]">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-blue-600/20 border border-blue-500/50 flex items-center justify-center shrink-0">
                <span className="text-blue-400 text-xs font-bold">NV</span>
              </div>
              <div className="flex flex-col flex-1 overflow-hidden">
                <span className="text-xs font-bold text-white truncate uppercase tracking-wider">Admin User</span>
                <span className="text-[10px] text-green-400 font-mono flex items-center gap-1 font-bold">
                  Connected
                </span>
              </div>
            </div>
          </div>
        </aside>

        {/* Center Viewport */}
        <div className="flex-1 flex flex-col min-w-0 bg-[#020617] relative overflow-y-auto">
          <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#1e293b 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
          
          <div className="flex-1 p-4 md:p-6 layout-content relative z-10 w-full overflow-x-hidden">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="max-w-7xl mx-auto"
            >
              <div className="flex sm:hidden items-center gap-2 mb-4">
                <span className="text-sm font-bold text-white tracking-wider uppercase">
                  {navItems.find(i => i.id === activeTab)?.name || 'Dashboard'}
                </span>
              </div>
              {renderContent()}
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
