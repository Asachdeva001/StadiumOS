'use client';

import React, { useState } from 'react';
import { useStore, Incident } from '@/store/useStore';
import { 
  Activity, 
  ToggleLeft, 
  ToggleRight, 
  Plus, 
  Trash2, 
  Sparkles,
  RefreshCw,
  AlertTriangle,
  Play,
  Volume2
} from 'lucide-react';

export default function OperationsView() {
  const { 
    simulationState, 
    toggleSimulation, 
    resetSimulation, 
    incidents, 
    addIncident, 
    updateIncidentStatus,
    resolveIncident 
  } = useStore();

  const [newTitle, setNewTitle] = useState('');
  const [newLocation, setNewLocation] = useState('');
  const [newSeverity, setNewSeverity] = useState<'low' | 'medium' | 'high'>('medium');
  const [announcementText, setAnnouncementText] = useState('');
  const [activeSpeech, setActiveSpeech] = useState(false);

  const handleCreateIncident = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newLocation) return;
    
    addIncident({
      type: 'other',
      title: newTitle,
      severity: newSeverity,
      location: newLocation,
      status: 'reported',
      summary: 'Manually logged incident. Dispatch team notified.',
      recommendation: 'Awaiting site scout feedback.'
    });

    setNewTitle('');
    setNewLocation('');
  };

  // Generate automated announcement using AI based on simulation state
  const handleAutoGenerateAnnouncement = () => {
    let announcement = 'Attention all spectators: Please follow directed corridors. Security staff are here to assist.';
    if (simulationState.heavyRain) {
      announcement = 'Attention fans: Rain shelter protocol is now active. Please proceed inside the covered concourses of the lower and upper tiers. Avoid outer plaza zones.';
    } else if (simulationState.gateClosure) {
      announcement = 'Important notice: Gate B is currently closed to entry and exit. All fans are directed to proceed to Gate D via the outer East bypass corridor.';
    } else if (simulationState.powerOutage) {
      announcement = 'System Announcement: Auxiliary backup power is currently active in Section 300. Elevators are reserved for VIP and medical access only. Please use escalators.';
    }
    setAnnouncementText(announcement);
  };

  const handleSpeakAnnouncement = () => {
    setActiveSpeech(true);
    setTimeout(() => {
      setActiveSpeech(false);
    }, 3000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-8rem)] overflow-y-auto pr-2 pb-6">
      
      {/* Simulation Control Sandbox Panel */}
      <div className="glass-panel p-5 rounded-2xl space-y-5">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-blue-400" />
            <h3 className="text-base font-bold text-white">Digital Twin Sandbox</h3>
          </div>
          <button 
            onClick={resetSimulation}
            className="p-1.5 bg-slate-900 border border-slate-800 rounded-lg text-slate-400 hover:text-slate-200 transition"
            title="Reset Sandbox"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
        <p className="text-xs text-slate-400 leading-relaxed">
          Toggle parameters to test the stadium&apos;s automated rerouting, dispatch triggers, and AI advisory recommendations.
        </p>

        <div className="space-y-3.5">
          {Object.entries(simulationState).map(([key, value]) => {
            const label = key.replace(/([A-Z])/g, ' $1');
            return (
              <div 
                key={key} 
                className="flex items-center justify-between p-3 bg-slate-900/60 border border-slate-800 rounded-xl"
              >
                <span className="text-xs font-semibold capitalize text-slate-300">
                  {label}
                </span>
                <button 
                  onClick={() => toggleSimulation(key as any)}
                  className="text-slate-400 hover:text-slate-200 transition"
                >
                  {value ? (
                    <ToggleRight className="w-9 h-9 text-blue-500" />
                  ) : (
                    <ToggleLeft className="w-9 h-9 text-slate-600" />
                  )}
                </button>
              </div>
            );
          })}
        </div>

        {/* Predictive Impact Output Box */}
        <div className="p-4 bg-slate-950/80 border border-slate-800 rounded-xl space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-blue-400">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Operational Impact Model</span>
          </div>
          <div className="text-[11px] text-slate-400 space-y-1">
            <div className="flex justify-between">
              <span>Egress capacity:</span>
              <span className={simulationState.gateClosure ? 'text-red-400' : 'text-emerald-400'}>
                {simulationState.gateClosure ? 'Red (50%)' : 'Nominal (100%)'}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Transit latency:</span>
              <span>{simulationState.heavyRain ? '+14 mins' : '+4 mins'}</span>
            </div>
            <div className="flex justify-between">
              <span>Staff distribution:</span>
              <span>{simulationState.crowdSurge ? 'Re-routing (12 units redirected)' : 'Standard'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Incident Manager Dashboard */}
      <div className="glass-panel p-5 rounded-2xl lg:col-span-2 space-y-6">
        <div>
          <h3 className="text-base font-bold text-white mb-3">Live Incident Control Panel</h3>
          <div className="space-y-3 max-h-80 overflow-y-auto">
            {incidents.map((inc) => (
              <div 
                key={inc.id} 
                className="p-3.5 bg-slate-900/40 border border-slate-800/80 rounded-xl flex items-start justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${
                      inc.severity === 'high' ? 'bg-red-500 glow-pulse-red' : inc.severity === 'medium' ? 'bg-amber-500' : 'bg-blue-500'
                    }`} />
                    <h4 className="text-xs font-bold text-slate-200">{inc.title}</h4>
                    <span className="text-[10px] text-slate-500">({inc.location})</span>
                  </div>
                  <p className="text-[11px] text-slate-400">{inc.summary}</p>
                </div>

                <div className="flex items-center gap-3">
                  <select
                    value={inc.status}
                    onChange={(e) => updateIncidentStatus(inc.id, e.target.value as any)}
                    className="bg-slate-950 border border-slate-800 text-[10px] text-slate-300 rounded p-1"
                  >
                    <option value="reported">Reported</option>
                    <option value="dispatching">Dispatching</option>
                    <option value="on-scene">On Scene</option>
                    <option value="resolved">Resolved</option>
                  </select>

                  <button 
                    onClick={() => resolveIncident(inc.id)}
                    className="p-1 text-slate-500 hover:text-rose-400 transition"
                    title="Mark Resolved"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Add Incident Form */}
        <div className="border-t border-slate-800/60 pt-4">
          <h4 className="text-xs font-bold text-slate-300 mb-3">Log Operational Incident</h4>
          <form onSubmit={handleCreateIncident} className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Incident Title (e.g. Broken barrier)"
              className="bg-slate-950/80 border border-slate-800 text-xs text-white p-2 rounded-lg outline-none"
            />
            <input
              type="text"
              value={newLocation}
              onChange={(e) => setNewLocation(e.target.value)}
              placeholder="Location (e.g. Gate C Plaza)"
              className="bg-slate-950/80 border border-slate-800 text-xs text-white p-2 rounded-lg outline-none"
            />
            <div className="flex gap-2">
              <select
                value={newSeverity}
                onChange={(e) => setNewSeverity(e.target.value as any)}
                className="bg-slate-950/80 border border-slate-800 text-xs text-slate-300 p-2 rounded-lg outline-none"
              >
                <option value="low">Low Severity</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
              <button 
                type="submit"
                className="bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs px-3 rounded-lg flex items-center justify-center gap-1 transition"
              >
                <Plus className="w-4 h-4" />
                Add
              </button>
            </div>
          </form>
        </div>

        {/* Announcement Dispatch */}
        <div className="border-t border-slate-800/60 pt-4 space-y-3">
          <div className="flex justify-between items-center">
            <h4 className="text-xs font-bold text-slate-300">Evacuation & Safety PA Announcer</h4>
            <button
              onClick={handleAutoGenerateAnnouncement}
              className="text-[10px] text-blue-400 font-bold flex items-center gap-1 hover:underline"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Generate from Sandbox
            </button>
          </div>
          <div className="flex items-center gap-3">
            <textarea
              value={announcementText}
              onChange={(e) => setAnnouncementText(e.target.value)}
              placeholder="Synthesize broadcast or select auto-generation from above..."
              className="flex-1 bg-slate-950/80 border border-slate-800 text-xs text-white p-3 rounded-xl outline-none resize-none h-16"
            />
            <button
              onClick={handleSpeakAnnouncement}
              disabled={!announcementText}
              className={`p-4 rounded-xl flex items-center justify-center shrink-0 transition ${
                activeSpeech 
                  ? 'bg-rose-600 text-white animate-pulse' 
                  : announcementText 
                  ? 'bg-emerald-600 text-white hover:bg-emerald-500 shadow-lg shadow-emerald-500/10' 
                  : 'bg-slate-800 text-slate-600 cursor-not-allowed'
              }`}
              title="Broadcasting audio live..."
            >
              <Volume2 className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
