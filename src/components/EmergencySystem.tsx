'use client';

import React, { useState } from 'react';
import { useStore } from '@/store/useStore';
import { 
  AlertTriangle, 
  Flame, 
  ShieldAlert, 
  Smile, 
  CloudRain, 
  Map, 
  Sparkles, 
  Volume2,
  Users,
  Compass
} from 'lucide-react';

export default function EmergencySystem() {
  const { incidents, addIncident } = useStore();
  const [activeSOS, setActiveSOS] = useState<string | null>(null);
  const [sosOutput, setSosOutput] = useState('');
  const [dispatchStatus, setDispatchStatus] = useState<string | null>(null);

  const handleSOSTrigger = (type: 'fire' | 'medical' | 'security' | 'weather' | 'missing_child') => {
    setActiveSOS(type);
    let title = '';
    let summary = '';
    let recommendation = '';
    let location = 'East Plaza Concourse';

    if (type === 'fire') {
      title = 'Class A Fire Sensor Alarm';
      summary = 'Smoke detector triggered in Kitchen Stall F-3. Automatic sprinklers standby.';
      recommendation = 'Dispatch nearest security agent with fire extinguisher. Open exit Gate C.';
    } else if (type === 'medical') {
      title = 'Cardiac Event Reported';
      summary = 'Spectator collapse reported near Section 204. Defibrillator unit requested.';
      recommendation = 'Dispatch First-Aid Unit 4. Direct EMT buggy via service corridor South-West.';
      location = 'Section 204, Row K';
    } else if (type === 'security') {
      title = 'Barrier Breach Altercation';
      summary = 'Physical altercation reported at Gate B ticket scan gates.';
      recommendation = 'Dispatch Security team unit 8. Activate camera feed 102. Temporary gate lock.';
      location = 'Gate B Outer Perimeter';
    } else if (type === 'weather') {
      title = 'Lightning Warning Protocol';
      summary = 'Lightning strike detected within 6-mile radius. High risk alert.';
      recommendation = 'Broadcast seek-shelter announcements. Guide fans away from open plaza corridors.';
      location = 'Stadium Roof Perimeter';
    } else if (type === 'missing_child') {
      title = 'Missing Minor Protocol (Code Amber)';
      summary = '7-year-old child reported separated from parents near gate C merchandise stall.';
      recommendation = 'Broadcast Code Amber. Lockdown exit gate turnstiles for inspection.';
      location = 'Gate C Promenade';
    }

    addIncident({
      type,
      title,
      severity: 'high',
      location,
      status: 'dispatching',
      summary,
      recommendation
    });

    setSosOutput(`SYSTEM SOS PROTOCOL: Dispatched team to ${location}. AI announcement prepared: "${recommendation}"`);
    setDispatchStatus('Incident logged. Emergency dispatch sequence active.');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-8rem)] overflow-y-auto pr-2 pb-6">
      
      {/* SOS Quick Trigger Console */}
      <div className="glass-panel p-5 rounded-2xl space-y-5">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-red-500 glow-pulse-red" />
          <h3 className="text-base font-bold text-white">SOS Dispatch Terminal</h3>
        </div>
        <p className="text-xs text-slate-400 leading-relaxed">
          Select incident classification to trigger instant multi-channel broadcasts, alert response teams, and generate smart evacuation vectors.
        </p>

        <div className="space-y-3">
          <button 
            onClick={() => handleSOSTrigger('fire')}
            className="w-full flex items-center gap-3 p-3 bg-red-600/10 border border-red-500/30 hover:bg-red-600/20 text-red-200 text-xs rounded-xl font-bold transition"
          >
            <Flame className="w-4 h-4 text-red-500" />
            <span>TRIGGER SOS: Fire / Smoke Stall F-3</span>
          </button>

          <button 
            onClick={() => handleSOSTrigger('medical')}
            className="w-full flex items-center gap-3 p-3 bg-red-600/10 border border-red-500/30 hover:bg-red-600/20 text-red-200 text-xs rounded-xl font-bold transition"
          >
            <AlertTriangle className="w-4 h-4 text-red-500" />
            <span>TRIGGER SOS: Medical Defibrillator Req.</span>
          </button>

          <button 
            onClick={() => handleSOSTrigger('security')}
            className="w-full flex items-center gap-3 p-3 bg-red-600/10 border border-red-500/30 hover:bg-red-600/20 text-red-200 text-xs rounded-xl font-bold transition"
          >
            <ShieldAlert className="w-4 h-4 text-red-500" />
            <span>TRIGGER SOS: Security Altercation Gate B</span>
          </button>

          <button 
            onClick={() => handleSOSTrigger('weather')}
            className="w-full flex items-center gap-3 p-3 bg-red-600/10 border border-red-500/30 hover:bg-red-600/20 text-red-200 text-xs rounded-xl font-bold transition"
          >
            <CloudRain className="w-4 h-4 text-red-500" />
            <span>TRIGGER SOS: Weather Storm Shutdown</span>
          </button>

          <button 
            onClick={() => handleSOSTrigger('missing_child')}
            className="w-full flex items-center gap-3 p-3 bg-amber-600/10 border border-amber-500/30 hover:bg-amber-600/20 text-amber-200 text-xs rounded-xl font-bold transition"
          >
            <Smile className="w-4 h-4 text-amber-500" />
            <span>TRIGGER SOS: Missing Minor Promenade C</span>
          </button>
        </div>
      </div>

      {/* Dispatch map / Evacuation plan status */}
      <div className="glass-panel p-5 rounded-2xl lg:col-span-2 space-y-6">
        <h3 className="text-base font-bold text-white">Emergency Response Coordinator</h3>
        
        {/* Dynamic warning panel */}
        {sosOutput && (
          <div className="p-4 bg-red-500/15 border border-red-500/20 rounded-xl space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-red-400 flex items-center gap-1">
                <ShieldAlert className="w-4 h-4" />
                CRITICAL ACTION PLAN
              </span>
              <span className="text-[10px] text-slate-400 uppercase font-mono">Status: active</span>
            </div>
            <p className="text-xs text-slate-200 leading-relaxed font-mono">
              {sosOutput}
            </p>
            {dispatchStatus && (
              <span className="text-[10px] font-bold text-emerald-400 block pt-1">
                ✓ {dispatchStatus}
              </span>
            )}
          </div>
        )}

        {/* Evacuation plan layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Evacuation zones */}
          <div className="p-4 bg-slate-900/60 border border-slate-800/80 rounded-xl space-y-3">
            <h4 className="text-xs font-bold text-slate-300 flex items-center gap-2">
              <Compass className="w-4 h-4 text-blue-400" />
              Evacuation Route Vectors
            </h4>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between items-center pb-2 border-b border-slate-800/40">
                <span className="text-slate-400">North Evac Corridor</span>
                <span className="text-emerald-400 font-bold">Clear</span>
              </div>
              <div className="flex justify-between items-center pb-2 border-b border-slate-800/40">
                <span className="text-slate-400">South Plaza (Gate B)</span>
                <span className="text-red-400 font-bold">Blocked / High density</span>
              </div>
              <div className="flex justify-between items-center pb-2 border-b border-slate-800/40">
                <span className="text-slate-400">West Promenade</span>
                <span className="text-emerald-400 font-bold">Clear</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Medical heliport zone</span>
                <span className="text-emerald-400 font-bold">Clear</span>
              </div>
            </div>
          </div>

          {/* Incident responder details */}
          <div className="p-4 bg-slate-900/60 border border-slate-800/80 rounded-xl space-y-3">
            <h4 className="text-xs font-bold text-slate-300 flex items-center gap-2">
              <Users className="w-4 h-4 text-purple-400" />
              Responder Units Staging
            </h4>
            <div className="space-y-2 text-xs text-slate-400">
              <p className="flex justify-between">
                <span>Medic buggy 1:</span>
                <span className="text-white font-semibold">East Depot (Available)</span>
              </p>
              <p className="flex justify-between">
                <span>Medic buggy 2:</span>
                <span className="text-emerald-400 font-semibold">On scene Section 114</span>
              </p>
              <p className="flex justify-between">
                <span>Security unit 8:</span>
                <span className="text-white font-semibold">Plaza entrance (Staged)</span>
              </p>
              <p className="flex justify-between">
                <span>Local Fire Depot:</span>
                <span className="text-slate-500">Standby standby</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
