'use client';

import React from 'react';
import { useStore } from '@/store/useStore';
import { 
  Leaf, 
  Trash2, 
  Droplet, 
  Zap, 
  Sparkles,
  TrendingDown,
  Clock,
  Compass
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const mockWasteBins = [
  { id: 'E-1', fullPercent: 24, location: 'East Concourse' },
  { id: 'E-2', fullPercent: 86, location: 'Gate B Entrance' },
  { id: 'E-3', fullPercent: 42, location: 'North Plaza' },
  { id: 'E-4', fullPercent: 95, location: 'East Plaza Restrooms' },
  { id: 'W-1', fullPercent: 12, location: 'West Concourse' },
];

const energyShareData = [
  { name: 'Solar Array', value: 35, color: '#10b981' },
  { name: 'Main Power Grid', value: 55, color: '#3b82f6' },
  { name: 'Battery Reserve', value: 10, color: '#f59e0b' },
];

export default function SustainabilityUI() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-8rem)] overflow-y-auto pr-2 pb-6">
      
      {/* Waste Bin Telemetry Console */}
      <div className="glass-panel p-5 rounded-2xl space-y-4 lg:col-span-2">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Trash2 className="w-5 h-5 text-blue-400" />
            <h3 className="text-base font-bold text-white">Smart Waste Bin Sensors</h3>
          </div>
          <span className="text-[10px] text-slate-500 font-bold">142 SENSORS ONLINE</span>
        </div>
        <p className="text-xs text-slate-400 leading-relaxed">
          Real-time bin occupancy monitoring. AI routes sanitation staff automatically to bins crossing the 85% threshold.
        </p>

        <div className="space-y-3.5">
          {mockWasteBins.map((bin) => {
            const isFull = bin.fullPercent > 80;
            const barColor = isFull ? 'bg-rose-500' : bin.fullPercent > 40 ? 'bg-amber-500' : 'bg-emerald-500';
            const badgeColor = isFull ? 'text-rose-400 bg-rose-500/10 border-rose-500/20' : bin.fullPercent > 40 ? 'text-amber-400 bg-amber-500/10 border-amber-500/20' : 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';

            return (
              <div key={bin.id} className="p-3 bg-slate-900/60 border border-slate-800 rounded-xl flex items-center justify-between">
                <div className="flex-1 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-200">Station Bin {bin.id}</span>
                      <span className="text-[10px] text-slate-500">| {bin.location}</span>
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${badgeColor}`}>
                      {bin.fullPercent}% Full
                    </span>
                  </div>

                  <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                    <div className={`h-full ${barColor} transition-all duration-500`} style={{ width: `${bin.fullPercent}%` }}></div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Resource meters (Water, Solar panels) */}
      <div className="glass-panel p-5 rounded-2xl flex flex-col justify-between">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <Leaf className="w-5 h-5 text-emerald-400 animate-pulse" />
            <h3 className="text-base font-bold text-white">Sustainability Matrix</h3>
          </div>

          {/* Water & Solar charts */}
          <div className="space-y-4">
            <div className="p-4 bg-slate-900/50 border border-slate-800 rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Droplet className="w-6 h-6 text-blue-400 shrink-0" />
                <div>
                  <span className="text-[10px] text-slate-500 uppercase block font-semibold">Water Recycled</span>
                  <span className="text-sm font-bold text-white">42,500 Liters / day</span>
                </div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-full">
                -12% Demand
              </span>
            </div>

            <div className="p-4 bg-slate-900/50 border border-slate-800 rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Zap className="w-6 h-6 text-amber-400 shrink-0" />
                <div>
                  <span className="text-[10px] text-slate-500 uppercase block font-semibold">Solar Generation</span>
                  <span className="text-sm font-bold text-white">124 kW/h Active</span>
                </div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-full">
                35% of Total
              </span>
            </div>
          </div>

          {/* Cleaners routing advisor */}
          <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl space-y-2">
            <div className="flex items-center gap-1 text-xs font-bold text-emerald-400">
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Cleaning Router</span>
            </div>
            <p className="text-[11px] text-slate-300 leading-relaxed">
              Bin E-4 exceeds 95% capacity. Suggested Cleaning Route: Dispatch sanitation crew member 2 (Carlos Santana) from Section 102 concourse depot to Bin E-4 immediately.
            </p>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between text-[10px] text-slate-500">
          <span>Carbon credits offset: +12.4t</span>
          <span className="text-emerald-400 font-bold">LEED Platinum</span>
        </div>
      </div>
    </div>
  );
}
