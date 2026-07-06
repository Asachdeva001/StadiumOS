'use client';

import React, { useState } from 'react';
import { useStore } from '@/store/useStore';
import { 
  Users, 
  TrendingUp, 
  Clock, 
  AlertTriangle,
  ChevronRight,
  Shield,
  Layers,
  Sparkles
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line
} from 'recharts';

const mockQueueArrivals = [
  { gate: 'Gate A', queue: 45, waitTime: 8, status: 'nominal' },
  { gate: 'Gate B', queue: 195, waitTime: 24, status: 'congested' },
  { gate: 'Gate C', queue: 60, waitTime: 11, status: 'nominal' },
  { gate: 'Gate D', queue: 30, waitTime: 4, status: 'fluid' },
];

const mockProjectionData = [
  { name: '10m ago', GateB: 120, GateD: 40 },
  { name: 'Now', GateB: 195, GateD: 30 },
  { name: 'In 10m', GateB: 240, GateD: 90 },
  { name: 'In 20m', GateB: 180, GateD: 140 },
  { name: 'In 30m', GateB: 110, GateD: 160 },
];

export default function CrowdIntelligence() {
  const { simulationState } = useStore();
  const [filter, setFilter] = useState<'all' | 'gates' | 'concourse' | 'transit'>('all');

  const getRiskStatus = () => {
    if (simulationState.crowdSurge || simulationState.gateClosure) {
      return { level: 'High Risk', color: 'text-red-400 bg-red-500/10 border-red-500/20' };
    }
    return { level: 'Medium Risk', color: 'text-amber-400 bg-amber-500/10 border-amber-500/20' };
  };

  const risk = getRiskStatus();

  return (
    <div className="space-y-6 overflow-y-auto max-h-[calc(100vh-8rem)] pr-2">
      {/* Risk Advisor Alert Banner */}
      <div className={`p-4 rounded-xl border flex items-center justify-between ${risk.color}`}>
        <div className="flex items-center gap-3">
          <AlertTriangle className="w-5 h-5" />
          <div>
            <h4 className="text-sm font-bold">Predictive Incident Warning: {risk.level}</h4>
            <p className="text-xs opacity-80 leading-relaxed mt-0.5">
              {simulationState.gateClosure 
                ? 'Egress gate closure limits intake. Projected arrivals at Gate D will surge by 140% in 15 minutes.' 
                : 'Current ticket scanning flow indicates Gate B backlog. Dynamic shuttle rerouting suggested.'}
            </p>
          </div>
        </div>
        <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded bg-slate-950/40">
          AI CRITICAL
        </span>
      </div>

      {/* Grid of details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Live Queue Monitors */}
        <div className="glass-panel p-5 rounded-2xl lg:col-span-2">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className="text-base font-bold text-white">Gate Queue & Scan Analytics</h3>
              <p className="text-xs text-slate-500">Telemetry updated from entrance turnstiles</p>
            </div>
            <div className="flex bg-slate-900 border border-slate-800 rounded-lg p-0.5 text-[10px] font-semibold text-slate-400">
              <button 
                onClick={() => setFilter('all')} 
                className={`px-2.5 py-1 rounded-md transition ${filter === 'all' ? 'bg-blue-600/20 text-blue-400' : 'hover:text-slate-200'}`}
              >
                All Zones
              </button>
              <button 
                onClick={() => setFilter('gates')} 
                className={`px-2.5 py-1 rounded-md transition ${filter === 'gates' ? 'bg-blue-600/20 text-blue-400' : 'hover:text-slate-200'}`}
              >
                Gates
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {mockQueueArrivals.map((g) => {
              const currentWait = simulationState.gateClosure && g.gate === 'Gate B' ? 45 : g.waitTime;
              const currentQueue = simulationState.gateClosure && g.gate === 'Gate B' ? 380 : g.queue;
              const severityColor = currentWait > 20 ? 'bg-rose-500' : currentWait > 10 ? 'bg-amber-500' : 'bg-emerald-500';
              const badgeColor = currentWait > 20 ? 'text-rose-400 bg-rose-500/10' : currentWait > 10 ? 'text-amber-400 bg-amber-500/10' : 'text-emerald-400 bg-emerald-500/10';

              return (
                <div key={g.gate} className="p-3 bg-slate-900/40 border border-slate-800/80 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-1.5 h-10 rounded-full ${severityColor}`}></div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-200">{g.gate} Entrance</h4>
                      <p className="text-[10px] text-slate-500">Turnstiles in operation: 8/8</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="text-center">
                      <span className="text-[10px] text-slate-500 block uppercase">Queue Size</span>
                      <span className="text-xs font-bold text-white">{currentQueue} pax</span>
                    </div>

                    <div className="text-center">
                      <span className="text-[10px] text-slate-500 block uppercase">Wait Time</span>
                      <span className={`text-xs font-bold px-2 py-0.5 rounded ${badgeColor}`}>{currentWait} mins</span>
                    </div>

                    <ChevronRight className="w-4 h-4 text-slate-600" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 15-30 Min Congestion Projections */}
        <div className="glass-panel p-5 rounded-2xl flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-5 h-5 text-blue-400" />
              <h3 className="text-base font-bold text-white">Egress Flow Projections</h3>
            </div>
            <p className="text-xs text-slate-400 mb-4 leading-relaxed">
              Predictive AI models projecting gate traffic congestion levels over the next 30 minutes.
            </p>

            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={mockProjectionData}>
                  <XAxis dataKey="name" stroke="#475569" fontSize={10} />
                  <YAxis stroke="#475569" fontSize={10} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px' }}
                    labelStyle={{ color: '#94a3b8', fontSize: 10 }}
                    itemStyle={{ fontSize: 11 }}
                  />
                  <Line type="monotone" dataKey="GateB" stroke="#ef4444" strokeWidth={2} activeDot={{ r: 4 }} name="Gate B" />
                  <Line type="monotone" dataKey="GateD" stroke="#10b981" strokeWidth={2} name="Gate D" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="text-[10px] text-slate-500 leading-snug border-t border-slate-800/60 pt-3">
            * Predictions recalculated every 45s based on automated ticket checkpoint scan data.
          </div>
        </div>
      </div>

      {/* Heatmap Grid representation */}
      <div className="glass-panel p-5 rounded-2xl">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-purple-400" />
            <h3 className="text-base font-bold text-white">Sensory Heatmap Matrix</h3>
          </div>
          <span className="text-xs text-slate-500 font-medium">8,200 telemetry points connected</span>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2.5">
          {Array.from({ length: 32 }).map((_, idx) => {
            let heat = 'bg-blue-900/35 border-blue-800/30 text-blue-400';
            let label = 'Nominal';
            
            // Randomly simulate heat patterns
            if (idx === 4 || idx === 11 || idx === 18) {
              heat = 'bg-rose-600/30 border-rose-500/30 text-rose-400';
              label = 'Crit Density';
            } else if (idx === 7 || idx === 15 || idx === 22 || idx === 29) {
              heat = 'bg-amber-600/30 border-amber-500/30 text-amber-400';
              label = 'Moderate';
            }

            return (
              <div 
                key={idx} 
                className={`p-3 rounded-lg border text-center text-[10px] font-bold flex flex-col justify-between aspect-square select-none ${heat}`}
              >
                <span>S-{100 + idx}</span>
                <span className="text-[8px] opacity-75 uppercase">{label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
