'use client';

import React, { useState, useEffect } from 'react';
import { useStore } from '@/store/useStore';
import { 
  MapPin, 
  Search, 
  Navigation, 
  AlertCircle,
  HelpCircle,
  Coffee,
  LifeBuoy,
  LogOut,
  Sparkles,
  Compass
} from 'lucide-react';

export default function IndoorNavigation() {
  const { simulationState, navigationQuery, setNavigationQuery, navigationResult, setNavigationResult } = useStore();
  const [fromLocation, setFromLocation] = useState('Gate B Arrival');
  const [toLocation, setToLocation] = useState(navigationQuery || 'Seat A-122');
  const [activeFacility, setActiveFacility] = useState<string | null>(null);

  useEffect(() => {
    if (navigationQuery) {
      setToLocation(navigationQuery);
    }
  }, [navigationQuery]);

  const handleRouteSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!toLocation) return;
    
    // Simulate smart dynamic routing with congestion awareness
    let route = ['Security Gate D Entrance', 'East Plaza Lift', 'Sector 102 Concourse', 'Aisle G', 'Seat A-122 Row 12'];
    let warning = undefined;
    let eta = '4 mins';
    let distance = '240m';

    if (simulationState.gateClosure) {
      warning = 'Gate B is currently closed due to capacity flow rules. Route automatically directed to North Gate D Entrance.';
      eta = '7 mins';
      distance = '380m';
      route = ['Security Gate D Entrance (Bypass)', 'North-East Ramp', 'Sector 104 Corridor', 'Aisle H', 'Seat A-122'];
    } else if (simulationState.heavyRain) {
      warning = 'Outdoor plaza routes are experiencing heavy congestion. Route redirected via covered indoor concourses.';
      eta = '6 mins';
      distance = '290m';
      route = ['Gate B Canopy Entrance', 'Indoor Service Gallery', 'East Escalator 3', 'Aisle G', 'Seat A-122'];
    }

    setNavigationResult({
      route,
      distance,
      eta,
      warning
    });
    setNavigationQuery(toLocation);
  };

  const handleFacilityClick = (fac: string) => {
    setActiveFacility(fac);
    let route: string[] = [];
    let eta = '1 min';
    let distance = '60m';

    if (fac === 'washroom') {
      route = ['Main Corridor', 'Section 112 Restrooms'];
    } else if (fac === 'food') {
      route = ['Plaza Central', 'Burger & Brew Court'];
    } else if (fac === 'merch') {
      route = ['East Ring Promenade', 'Official FIFA Store'];
    } else if (fac === 'exit') {
      route = ['Section 112 Passage', 'Gate D Exit Boulevard'];
    }

    setNavigationResult({
      route,
      distance,
      eta,
      warning: simulationState.gateClosure ? 'Gate B closed. Route points towards Gate D Exit.' : undefined
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-8rem)]">
      {/* Route Finder Form Panel */}
      <div className="glass-panel p-5 rounded-2xl flex flex-col justify-between">
        <div className="space-y-5">
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-blue-400" />
            <h3 className="text-base font-bold text-white">Smart Indoor Router</h3>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Specify seat indices or select facilities. Reroutes automatically to avoid crowd bottlenecks and closed check gates.
          </p>

          <form onSubmit={handleRouteSearch} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Current Location</label>
              <div className="flex items-center bg-slate-950/60 border border-slate-800 rounded-xl px-3 py-2">
                <MapPin className="w-4 h-4 text-slate-500 mr-2 shrink-0" />
                <input
                  type="text"
                  value={fromLocation}
                  onChange={(e) => setFromLocation(e.target.value)}
                  className="bg-transparent border-0 outline-none text-xs text-white placeholder-slate-600 w-full"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Destination</label>
              <div className="flex items-center bg-slate-950/60 border border-slate-800 rounded-xl px-3 py-2">
                <Search className="w-4 h-4 text-slate-500 mr-2 shrink-0" />
                <input
                  type="text"
                  value={toLocation}
                  onChange={(e) => setToLocation(e.target.value)}
                  placeholder="e.g. Seat A-122"
                  className="bg-transparent border-0 outline-none text-xs text-white placeholder-slate-600 w-full"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs py-2.5 px-4 rounded-xl transition flex items-center justify-center gap-2 shadow-lg shadow-blue-500/10"
            >
              <Navigation className="w-3.5 h-3.5" />
              Calculate Smart Route
            </button>
          </form>

          {/* Facilities Quick Toggles */}
          <div className="space-y-2">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Find Nearest Facility</span>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => handleFacilityClick('washroom')}
                className="flex items-center gap-2 p-2.5 rounded-lg border border-slate-800 bg-slate-900/40 hover:bg-slate-800/40 text-left text-xs transition text-slate-300"
              >
                <HelpCircle className="w-3.5 h-3.5 text-blue-400" />
                <span>Washroom</span>
              </button>
              <button
                onClick={() => handleFacilityClick('food')}
                className="flex items-center gap-2 p-2.5 rounded-lg border border-slate-800 bg-slate-900/40 hover:bg-slate-800/40 text-left text-xs transition text-slate-300"
              >
                <Coffee className="w-3.5 h-3.5 text-amber-400" />
                <span>Food Court</span>
              </button>
              <button
                onClick={() => handleFacilityClick('merch')}
                className="flex items-center gap-2 p-2.5 rounded-lg border border-slate-800 bg-slate-900/40 hover:bg-slate-800/40 text-left text-xs transition text-slate-300"
              >
                <LifeBuoy className="w-3.5 h-3.5 text-purple-400" />
                <span>Merch Shop</span>
              </button>
              <button
                onClick={() => handleFacilityClick('exit')}
                className="flex items-center gap-2 p-2.5 rounded-lg border border-slate-800 bg-slate-900/40 hover:bg-slate-800/40 text-left text-xs transition text-slate-300"
              >
                <LogOut className="w-3.5 h-3.5 text-emerald-400" />
                <span>Least Crowded Exit</span>
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic Route Results */}
        {navigationResult && (
          <div className="mt-4 pt-4 border-t border-slate-800 space-y-3">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-400">Est. Travel Time:</span>
              <span className="text-blue-400">{navigationResult.eta} ({navigationResult.distance})</span>
            </div>

            {navigationResult.warning && (
              <div className="p-2.5 bg-amber-500/10 border border-amber-500/20 rounded-lg text-[10px] text-amber-300 flex items-start gap-1.5 leading-snug">
                <AlertCircle className="w-4 h-4 shrink-0 text-amber-400" />
                <span>{navigationResult.warning}</span>
              </div>
            )}

            <div className="space-y-2">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Turn-by-Turn Steps</span>
              <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                {navigationResult.route.map((step, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs">
                    <span className="w-4 h-4 rounded-full bg-blue-600/20 border border-blue-500/30 text-[9px] font-black text-blue-400 flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <span className="text-slate-300">{step}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* SVG Stadium Map Simulator */}
      <div className="glass-panel p-5 rounded-2xl lg:col-span-2 flex flex-col justify-between relative overflow-hidden">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-bold text-white">Interactive Stadium Twin Grid</h3>
            <p className="text-xs text-slate-500">Real-time occupancy sensor mapping</p>
          </div>
          <div className="flex gap-3 text-[10px] font-semibold text-slate-400">
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-rose-500 opacity-60"></span> High Congestion</span>
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-amber-500 opacity-60"></span> Medium</span>
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-blue-500 opacity-60"></span> Open</span>
          </div>
        </div>

        {/* Vector SVG Stadium Representation */}
        <div className="flex-1 flex items-center justify-center relative min-h-[300px]">
          <svg viewBox="0 0 400 400" className="w-full max-w-[340px] h-auto">
            {/* Outer ring */}
            <circle cx="200" cy="200" r="180" fill="none" stroke="#1e293b" strokeWidth="6" />
            <circle cx="200" cy="200" r="170" fill="none" stroke="#111827" strokeWidth="2" />
            
            {/* Lower Tier Rings */}
            <circle cx="200" cy="200" r="130" fill="none" stroke="#1e293b" strokeWidth="4" />
            
            {/* Inner Pitch */}
            <rect x="130" y="110" width="140" height="180" rx="6" fill="#10b981" fillOpacity="0.1" stroke="#10b981" strokeWidth="2" />
            {/* Pitch Markings */}
            <circle cx="200" cy="200" r="25" fill="none" stroke="#10b981" strokeWidth="1.5" strokeOpacity="0.4" />
            <line x1="130" y1="200" x2="270" y2="200" stroke="#10b981" strokeWidth="1.5" strokeOpacity="0.4" />
            
            {/* Seating Sections & Gates */}
            {/* GATE A - North */}
            <path d="M 180 30 L 220 30" stroke="#3b82f6" strokeWidth="4" strokeLinecap="round" />
            <text x="200" y="22" fill="#3b82f6" fontSize="10" fontWeight="bold" textAnchor="middle">GATE A</text>

            {/* GATE B - South */}
            <path 
              d="M 180 370 L 220 370" 
              stroke={simulationState.gateClosure ? '#ef4444' : '#3b82f6'} 
              strokeWidth="4" 
              strokeLinecap="round" 
            />
            <text 
              x="200" 
              y="386" 
              fill={simulationState.gateClosure ? '#ef4444' : '#3b82f6'} 
              fontSize="10" 
              fontWeight="bold" 
              textAnchor="middle"
            >
              GATE B {simulationState.gateClosure ? '(CLOSED)' : ''}
            </text>

            {/* GATE C - West */}
            <path d="M 30 180 L 30 220" stroke="#3b82f6" strokeWidth="4" strokeLinecap="round" />
            <text x="18" y="204" fill="#3b82f6" fontSize="10" fontWeight="bold" textAnchor="middle" transform="rotate(-90 18 204)">GATE C</text>

            {/* GATE D - East */}
            <path d="M 370 180 L 370 220" stroke="#10b981" strokeWidth="4" strokeLinecap="round" />
            <text x="382" y="204" fill="#10b981" fontSize="10" fontWeight="bold" textAnchor="middle" transform="rotate(90 382 204)">GATE D</text>

            {/* Congested Heat Sectors */}
            {/* Sector 102 - East */}
            <path d="M 280 120 A 110 110 0 0 1 310 200" fill="none" stroke="#ef4444" strokeWidth="12" strokeOpacity="0.4" />
            {/* Sector 112 - South East */}
            <path d="M 270 280 A 110 110 0 0 1 200 310" fill="none" stroke="#f59e0b" strokeWidth="12" strokeOpacity="0.5" />
            {/* Sector 104 - North West */}
            <path d="M 90 120 A 110 110 0 0 0 90 200" fill="none" stroke="#3b82f6" strokeWidth="12" strokeOpacity="0.3" />

            {/* Dynamic Overlay Navigation Line if route active */}
            {navigationResult && (
              <>
                {simulationState.gateClosure ? (
                  // Path starting from Gate D (East) to Section 102 (East Inner Ring)
                  <path d="M 370 200 Q 300 200 280 160" fill="none" stroke="#10b981" strokeWidth="3" strokeDasharray="5,3" className="animate-[dash_2s_linear_infinite]" />
                ) : (
                  // Path starting from Gate B (South) to Section 102 (East Inner Ring)
                  <path d="M 200 370 Q 200 300 270 260" fill="none" stroke="#3b82f6" strokeWidth="3" strokeDasharray="5,3" className="animate-[dash_2s_linear_infinite]" />
                )}
                <circle cx="280" cy="160" r="4" fill="#3b82f6" />
                <text x="288" y="156" fill="#fff" fontSize="8" fontWeight="semibold">SEAT A-122</text>
              </>
            )}

            {/* Restrooms, Merch Icons on Map */}
            <circle cx="290" cy="270" r="6" fill="#8b5cf6" />
            <text x="290" y="272" fill="#fff" fontSize="7" fontWeight="bold" textAnchor="middle">W</text>

            <circle cx="110" cy="150" r="6" fill="#f59e0b" />
            <text x="110" y="152" fill="#fff" fontSize="7" fontWeight="bold" textAnchor="middle">F</text>
          </svg>
        </div>

        {/* Dynamic Route HUD Advice overlay */}
        <div className="absolute bottom-4 left-4 right-4 glass-panel p-3 rounded-xl border-blue-500/20 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span className="text-slate-300">AI dynamically updates coordinates depending on crowd flux updates.</span>
          </div>
          <span className="text-[10px] text-slate-500 font-bold">SYSTEM ACTIVE</span>
        </div>
      </div>
    </div>
  );
}
