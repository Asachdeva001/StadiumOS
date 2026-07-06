'use client';

import React from 'react';
import { useStore, ActiveTab } from '@/store/useStore';
import { 
  LayoutDashboard, 
  MessageSquare, 
  Map, 
  Users, 
  Activity, 
  Bus, 
  AlertTriangle, 
  UserCheck, 
  Accessibility, 
  Leaf, 
  Settings,
  ShieldCheck,
  Zap,
  CloudRain
} from 'lucide-react';

interface SidebarItem {
  id: ActiveTab;
  label: string;
  icon: React.ComponentType<any>;
  roles: ('fan' | 'ops' | 'volunteer' | 'security')[];
}

const sidebarItems: SidebarItem[] = [
  { id: 'dashboard', label: 'Command Center', icon: LayoutDashboard, roles: ['ops', 'security', 'volunteer', 'fan'] },
  { id: 'concierge', label: 'AI Concierge', icon: MessageSquare, roles: ['fan', 'ops', 'volunteer', 'security'] },
  { id: 'navigation', label: 'Seat Navigation', icon: Map, roles: ['fan', 'ops', 'volunteer', 'security'] },
  { id: 'crowd', label: 'Crowd Intelligence', icon: Users, roles: ['ops', 'security'] },
  { id: 'operations', label: 'Digital Twin Twin', icon: Activity, roles: ['ops', 'security'] },
  { id: 'transport', label: 'Transit Planner', icon: Bus, roles: ['fan', 'ops', 'security'] },
  { id: 'emergency', label: 'Emergency SOS', icon: AlertTriangle, roles: ['security', 'ops'] },
  { id: 'volunteers', label: 'Volunteer Copilot', icon: UserCheck, roles: ['volunteer', 'ops'] },
  { id: 'accessibility', label: 'Accessibility AI', icon: Accessibility, roles: ['fan', 'ops', 'volunteer', 'security'] },
  { id: 'sustainability', label: 'Sustainability', icon: Leaf, roles: ['ops'] },
  { id: 'settings', label: 'Settings', icon: Settings, roles: ['fan', 'ops', 'volunteer', 'security'] },
];

export default function Sidebar() {
  const { activeTab, setActiveTab, currentRole, simulationState } = useStore();

  const filteredItems = sidebarItems.filter(item => item.roles.includes(currentRole));

  return (
    <aside className="w-64 glass-panel border-r border-slate-800 flex flex-col h-full z-10">
      {/* Title / Branding */}
      <div className="p-6 border-b border-slate-800/60">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-lg text-white shadow-lg shadow-blue-500/20 glow-pulse">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-bold text-lg text-white tracking-wider">StadiumOS AI</h1>
            <span className="text-[10px] text-blue-400 font-semibold tracking-widest uppercase">FIFA 2026</span>
          </div>
        </div>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
        <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest px-3 mb-2">
          SYSTEM OPERATIONS
        </div>
        {filteredItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-250 ${
                isActive 
                  ? 'bg-blue-600/20 text-blue-400 border-l-4 border-blue-500 font-semibold pl-2' 
                  : 'text-slate-400 hover:bg-slate-800/40 hover:text-slate-200'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-blue-400' : 'text-slate-400'}`} />
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Simulator Telemetry / System Status */}
      <div className="p-4 border-t border-slate-800/60 bg-slate-900/30">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
            SIMULATOR STATES
          </span>
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2 text-[11px]">
          <div className={`p-2 rounded border flex items-center gap-1.5 ${
            simulationState.heavyRain ? 'bg-amber-500/10 border-amber-500/30 text-amber-400' : 'bg-slate-800/30 border-slate-700/30 text-slate-400'
          }`}>
            <CloudRain className="w-3.5 h-3.5" />
            <span>Rain</span>
          </div>
          <div className={`p-2 rounded border flex items-center gap-1.5 ${
            simulationState.gateClosure ? 'bg-red-500/10 border-red-500/30 text-red-400' : 'bg-slate-800/30 border-slate-700/30 text-slate-400'
          }`}>
            <Zap className="w-3.5 h-3.5" />
            <span>Gate Close</span>
          </div>
          <div className={`p-2 rounded border flex items-center gap-1.5 ${
            simulationState.powerOutage ? 'bg-red-500/10 border-red-500/30 text-red-400' : 'bg-slate-800/30 border-slate-700/30 text-slate-400'
          }`}>
            <Zap className="w-3.5 h-3.5" />
            <span>Outage</span>
          </div>
          <div className={`p-2 rounded border flex items-center gap-1.5 ${
            simulationState.crowdSurge ? 'bg-amber-500/10 border-amber-500/30 text-amber-400' : 'bg-slate-800/30 border-slate-700/30 text-slate-400'
          }`}>
            <Users className="w-3.5 h-3.5" />
            <span>Surge</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
