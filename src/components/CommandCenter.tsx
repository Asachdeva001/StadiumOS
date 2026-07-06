'use client';

import React from 'react';
import { useStore } from '@/store/useStore';
import { 
  Users, 
  TrendingUp, 
  MapPin, 
  Clock, 
  Zap, 
  AlertTriangle, 
  Sparkles,
  Wifi,
  CloudRain,
  Flame,
  ArrowRight
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';

const mockOccupancyHistory = [
  { time: '17:00', fans: 20000, congestion: 15 },
  { time: '18:00', fans: 45000, congestion: 40 },
  { time: '19:00', fans: 68000, congestion: 75 },
  { time: '20:00', fans: 78500, congestion: 88 },
  { time: '20:30', fans: 79200, congestion: 92 },
];

export default function CommandCenter() {
  const { incidents, weather, transport, alerts, simulationState } = useStore();

  const totalCapacity = 80000;
  const currentFans = simulationState.crowdSurge ? 79850 : 79200;
  const occupancyPercent = ((currentFans / totalCapacity) * 100).toFixed(1);

  // Active AI Command Advisor recommendation list
  const getAIRecommendations = () => {
    const recs = [];
    if (simulationState.heavyRain) {
      recs.push({
        id: 'r1',
        title: 'Rain shelter protocol',
        text: 'Pre-allocate 15 staff members to North and East concourses to guide fans inside the roofed parameters.',
        urgency: 'high'
      });
    }
    if (simulationState.gateClosure) {
      recs.push({
        id: 'r2',
        title: 'Gate B closure redirection',
        text: 'Deploy automated signage boards at Outer Perimeter checkpoint to reroute pedestrian walk streams to Gate D.',
        urgency: 'high'
      });
    }
    if (simulationState.crowdSurge) {
      recs.push({
        id: 'r3',
        title: 'Metro plaza congestion relief',
        text: 'Transit operations: Pause direct arrivals from gate B escalators. Hold line queue at platforms for 4-minute intervals.',
        urgency: 'high'
      });
    }
    if (recs.length === 0) {
      recs.push({
        id: 'r-default-1',
        title: 'Pre-emptive capacity management',
        text: 'Gate B will reach capacity in 15 minutes. Recommend redirecting arriving fans via North corridor to Gate D.',
        urgency: 'medium'
      });
      recs.push({
        id: 'r-default-2',
        title: 'Post-match departure dispatch',
        text: 'Initiate shuttle bus staging sequence at North depot to coordinate with egress patterns.',
        urgency: 'low'
      });
    }
    return recs;
  };

  return (
    <div className="space-y-6 overflow-y-auto max-h-[calc(100vh-8rem)] pr-2">
      {/* Overview stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Occupancy Card */}
        <div className="glass-panel p-5 rounded-2xl relative overflow-hidden">
          <div className="flex justify-between items-start mb-2">
            <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Live Occupancy</span>
            <Users className="w-4 h-4 text-blue-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white">{currentFans.toLocaleString()}</span>
            <span className="text-xs text-slate-500">/ {totalCapacity.toLocaleString()}</span>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs">
            <span className="text-blue-400 font-bold">{occupancyPercent}% capacity</span>
            <span className="text-slate-500">Normal operations</span>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-800">
            <div 
              className="h-full bg-blue-500 rounded-full transition-all duration-500" 
              style={{ width: `${occupancyPercent}%` }}
            ></div>
          </div>
        </div>

        {/* Security Alerts Card */}
        <div className="glass-panel p-5 rounded-2xl relative overflow-hidden">
          <div className="flex justify-between items-start mb-2">
            <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Active Incidents</span>
            <AlertTriangle className="w-4 h-4 text-rose-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white">
              {incidents.filter(i => i.status !== 'resolved').length}
            </span>
            <span className="text-xs text-rose-500 font-semibold bg-rose-500/10 px-1.5 py-0.5 rounded">
              {incidents.filter(i => i.severity === 'high' && i.status !== 'resolved').length} Critical
            </span>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
            <span>Security Response level:</span>
            <span className="text-rose-400 font-bold">Standard</span>
          </div>
        </div>

        {/* Transit Status Card */}
        <div className="glass-panel p-5 rounded-2xl relative overflow-hidden">
          <div className="flex justify-between items-start mb-2">
            <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Transit Delays</span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white">+{transport.trafficDelayMin}m</span>
            <span className="text-xs text-slate-400">Avg. Delay</span>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
            <span>Metro Line 1:</span>
            <span className="text-emerald-400 font-bold">99.2% uptime</span>
          </div>
        </div>

        {/* Weather Alerts Card */}
        <div className="glass-panel p-5 rounded-2xl relative overflow-hidden">
          <div className="flex justify-between items-start mb-2">
            <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Network Integrity</span>
            <Wifi className="w-4 h-4 text-emerald-400 animate-pulse" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white">99.98%</span>
            <span className="text-xs text-emerald-400 font-semibold bg-emerald-500/10 px-1.5 py-0.5 rounded">
              Optimal
            </span>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
            <span>WIFI coverage:</span>
            <span className="text-slate-300">All zones active</span>
          </div>
        </div>
      </div>

      {/* Main Charts & Command Advisor */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Occupancy Chart */}
        <div className="glass-panel p-5 rounded-2xl lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-white">Crowd Telemetry Graph</h3>
              <p className="text-xs text-slate-500">Live spectator count & congestion trends</p>
            </div>
            <div className="flex gap-2">
              <span className="flex items-center gap-1.5 text-xs text-slate-400">
                <span className="w-2.5 h-2.5 rounded bg-blue-500"></span> Fans
              </span>
              <span className="flex items-center gap-1.5 text-xs text-slate-400">
                <span className="w-2.5 h-2.5 rounded bg-purple-500"></span> Congestion %
              </span>
            </div>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockOccupancyHistory}>
                <defs>
                  <linearGradient id="colorFans" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorCongestion" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" stroke="#475569" fontSize={11} />
                <YAxis stroke="#475569" fontSize={11} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px' }}
                  labelStyle={{ color: '#94a3b8', fontSize: 11 }}
                  itemStyle={{ fontSize: 12 }}
                />
                <Area type="monotone" dataKey="fans" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorFans)" />
                <Area type="monotone" dataKey="congestion" stroke="#8b5cf6" strokeWidth={2} fillOpacity={1} fill="url(#colorCongestion)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Command Advisor Panel */}
        <div className="glass-panel p-5 rounded-2xl flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-5 h-5 text-blue-400" />
              <h3 className="text-base font-bold text-white">AI Command Advisor</h3>
            </div>
            <p className="text-xs text-slate-400 mb-4 leading-relaxed">
              Generative recommendation engine based on live telemetry, crowd density feeds, and weather indicators.
            </p>

            <div className="space-y-3">
              {getAIRecommendations().map((rec) => (
                <div 
                  key={rec.id} 
                  className={`p-3 rounded-lg border text-xs ${
                    rec.urgency === 'high' 
                      ? 'bg-rose-500/10 border-rose-500/20 text-rose-200' 
                      : rec.urgency === 'medium'
                      ? 'bg-amber-500/10 border-amber-500/20 text-amber-200'
                      : 'bg-slate-800/40 border-slate-700/50 text-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1 font-semibold">
                    <span>{rec.title}</span>
                    <span className="uppercase text-[9px] px-1.5 py-0.5 rounded bg-slate-900/60">
                      {rec.urgency}
                    </span>
                  </div>
                  <p className="text-slate-400 leading-snug">{rec.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800/50 flex items-center justify-between text-xs text-blue-400">
            <span>Dynamic operational feedback active</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>

      {/* Telemetry Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Active Incidents Ticker */}
        <div className="glass-panel p-5 rounded-2xl md:col-span-2">
          <h3 className="text-base font-bold text-white mb-3">Operational Incidents Stream</h3>
          <div className="space-y-3 max-h-56 overflow-y-auto">
            {incidents.map((inc) => (
              <div key={inc.id} className="p-3.5 bg-slate-900/50 rounded-xl border border-slate-800/80 flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${
                      inc.severity === 'high' ? 'bg-red-500 glow-pulse-red' : inc.severity === 'medium' ? 'bg-amber-500' : 'bg-blue-500'
                    }`} />
                    <h4 className="text-xs font-bold text-slate-200">{inc.title}</h4>
                    <span className="text-[10px] text-slate-500">| {inc.location}</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">{inc.summary}</p>
                  {inc.recommendation && (
                    <div className="text-[11px] text-blue-400 mt-1 bg-blue-500/5 p-1 px-2 rounded border border-blue-500/10">
                      <strong>AI Suggestion:</strong> {inc.recommendation}
                    </div>
                  )}
                </div>
                <div className="text-right shrink-0">
                  <span className="text-[10px] text-slate-500 block mb-1">{inc.time}</span>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize ${
                    inc.status === 'resolved' ? 'bg-emerald-500/15 text-emerald-400' : 'bg-amber-500/15 text-amber-400'
                  }`}>
                    {inc.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live Transit Feeds */}
        <div className="glass-panel p-5 rounded-2xl">
          <h3 className="text-base font-bold text-white mb-3">Transit & Egress Feeds</h3>
          <div className="space-y-3.5 text-xs">
            <div className="flex justify-between items-center pb-2 border-b border-slate-800/40">
              <span className="text-slate-400">Metro Line A Status</span>
              <span className="text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-full">Normal</span>
            </div>
            <div className="flex justify-between items-center pb-2 border-b border-slate-800/40">
              <span className="text-slate-400">Shuttle Bus Loop</span>
              <span className="text-white font-semibold">Every {transport.shuttleFrequencyMin} mins</span>
            </div>
            <div className="flex justify-between items-center pb-2 border-b border-slate-800/40">
              <span className="text-slate-400">West Car Parking</span>
              <span className="text-amber-400 font-semibold">{transport.parkingOccupancyPercent}% Full</span>
            </div>
            <div className="flex justify-between items-center pb-2 border-b border-slate-800/40">
              <span className="text-slate-400">Taxis availability</span>
              <span className="text-emerald-400 font-semibold">High (Plaza West)</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Regional Hwy traffic</span>
              <span className="text-white">Medium delays</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
