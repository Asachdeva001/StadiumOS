'use client';

import React from 'react';
import { useStore } from '@/store/useStore';
import { 
  Bus, 
  Car, 
  Clock, 
  MapPin, 
  Navigation, 
  AlertTriangle,
  Sparkles,
  ArrowRight,
  TrendingUp
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip 
} from 'recharts';

const mockParkingTelemetry = [
  { name: 'East Lot', filled: 88, total: 300 },
  { name: 'West Lot', filled: 94, total: 400 },
  { name: 'North Lot', filled: 62, total: 500 },
  { name: 'VIP Deck', filled: 45, total: 100 },
];

export default function TransportPlanner() {
  const { transport, simulationState } = useStore();

  const getTransitRecommendation = () => {
    if (simulationState.heavyRain) {
      return {
        text: 'Heavy rain active. Highway speeds are down 30%. Recommend taking the Metro Line A directly; platform delays are minimal compared to bus queues.',
        option: 'Metro Line A',
        savings: '15 mins savings'
      };
    }
    if (simulationState.gateClosure) {
      return {
        text: 'Gate B closure causing shuttle queue backlogs. Walk to East Exit Gate D to catch the Express Shuttle Loop.',
        option: 'Express Shuttle Loop via Gate D',
        savings: '12 mins savings'
      };
    }
    return {
      text: 'Traffic flow nominal. Shuttle bus departures staging sequentially. The best departure window to avoid exit blockages is between 21:30 and 21:50.',
      option: 'Shuttle Loop East',
      savings: '9 mins savings'
    };
  };

  const rec = getTransitRecommendation();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-8rem)] overflow-y-auto pr-2 pb-6">
      
      {/* Transit Overview & AI Dispatch recommendations */}
      <div className="glass-panel p-5 rounded-2xl flex flex-col justify-between">
        <div className="space-y-5">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-blue-400" />
            <h3 className="text-base font-bold text-white">Smart Egress Planner</h3>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            AI analyses highway queues, rideshare wait zones, and train platforms to advise spectators on optimal exit vectors.
          </p>

          <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-blue-400">
              <span>RECOMMENDED DEPARTURE</span>
              <span className="uppercase text-[9px] bg-blue-500/25 px-1.5 py-0.5 rounded text-blue-200">
                {rec.savings}
              </span>
            </div>
            <h4 className="text-xs font-bold text-slate-200">{rec.option}</h4>
            <p className="text-[11px] text-slate-300 leading-relaxed">
              {rec.text}
            </p>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between text-[10px] text-slate-500">
          <span>Updates stream live from municipal road grids</span>
          <TrendingUp className="w-3.5 h-3.5" />
        </div>
      </div>

      {/* Transit Telemetry Meters */}
      <div className="glass-panel p-5 rounded-2xl lg:col-span-2 space-y-6">
        <h3 className="text-base font-bold text-white">Live Transit & Parking Telemetry</h3>
        
        {/* Status Metrics grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-3.5 bg-slate-900/50 border border-slate-800/80 rounded-xl flex items-center gap-3">
            <Bus className="w-8 h-8 text-blue-400 shrink-0" />
            <div>
              <span className="text-[10px] text-slate-500 uppercase block font-semibold">Shuttle Frequency</span>
              <span className="text-sm font-bold text-white">Every {transport.shuttleFrequencyMin} mins</span>
            </div>
          </div>

          <div className="p-3.5 bg-slate-900/50 border border-slate-800/80 rounded-xl flex items-center gap-3">
            <Car className="w-8 h-8 text-amber-400 shrink-0" />
            <div>
              <span className="text-[10px] text-slate-500 uppercase block font-semibold">Parking Availability</span>
              <span className="text-sm font-bold text-white">{100 - transport.parkingOccupancyPercent}% spots free</span>
            </div>
          </div>

          <div className="p-3.5 bg-slate-900/50 border border-slate-800/80 rounded-xl flex items-center gap-3">
            <Clock className="w-8 h-8 text-emerald-400 shrink-0" />
            <div>
              <span className="text-[10px] text-slate-500 uppercase block font-semibold">Highway Delay</span>
              <span className="text-sm font-bold text-white">+{transport.trafficDelayMin} mins delay</span>
            </div>
          </div>
        </div>

        {/* Recharts parking bar graph */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-slate-300">Parking Lot Capacity Occupancies</h4>
          <div className="h-44 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockParkingTelemetry}>
                <XAxis dataKey="name" stroke="#475569" fontSize={10} />
                <YAxis stroke="#475569" fontSize={10} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px' }}
                  itemStyle={{ fontSize: 11 }}
                />
                <Bar dataKey="filled" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Occupancy %" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
