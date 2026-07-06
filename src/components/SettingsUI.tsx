'use client';

import React, { useState } from 'react';
import { useStore } from '@/store/useStore';
import { 
  Settings, 
  Cpu, 
  Wifi, 
  Database, 
  Save, 
  ShieldCheck, 
  RefreshCw 
} from 'lucide-react';

export default function SettingsUI() {
  const [model, setModel] = useState('gemini-3.5-flash');
  const [syncRate, setSyncRate] = useState('5');
  const [stadiumName, setStadiumName] = useState('MetLife Stadium (New York/New Jersey)');
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
    }, 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-8rem)] overflow-y-auto pr-2 pb-6">
      
      {/* Stadium configuration form */}
      <div className="glass-panel p-5 rounded-2xl lg:col-span-2 space-y-6">
        <div className="flex items-center gap-2">
          <Settings className="w-5 h-5 text-blue-400" />
          <h3 className="text-base font-bold text-white">StadiumOS Configuration</h3>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Tournament Stadium</label>
              <input
                type="text"
                value={stadiumName}
                onChange={(e) => setStadiumName(e.target.value)}
                className="w-full bg-slate-950/80 border border-slate-800 text-xs text-white p-2.5 rounded-lg outline-none focus:border-blue-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Telemetry Refresh Rate (seconds)</label>
              <select
                value={syncRate}
                onChange={(e) => setSyncRate(e.target.value)}
                className="w-full bg-slate-950/80 border border-slate-800 text-xs text-slate-300 p-2.5 rounded-lg outline-none"
              >
                <option value="2">2 seconds (Real-time)</option>
                <option value="5">5 seconds (Standard)</option>
                <option value="10">10 seconds (Eco-mode)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">AI Core Model Engine</label>
              <select
                value={model}
                onChange={(e) => setModel(e.target.value)}
                className="w-full bg-slate-950/80 border border-slate-800 text-xs text-slate-300 p-2.5 rounded-lg outline-none"
              >
                <option value="gemini-3.5-flash">Gemini 3.5 Flash (Recommended)</option>
                <option value="gemini-1.5-pro">Gemini 1.5 Pro</option>
                <option value="custom-stadium-v2">Custom Fine-Tuned StadiumOS LLM</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">System Security Mode</label>
              <div className="bg-slate-900/60 border border-slate-800 rounded-lg p-2.5 flex items-center justify-between text-xs">
                <span className="text-slate-300 font-semibold flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  W杯 SECURED (Level 4)
                </span>
                <span className="text-[9px] text-slate-500">Auto-configured</span>
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs py-2 px-6 rounded-xl transition flex items-center justify-center gap-1.5"
          >
            <Save className="w-3.5 h-3.5" />
            {saved ? 'System Synced!' : 'Save System Settings'}
          </button>
        </form>
      </div>

      {/* API Integrations Status panel */}
      <div className="glass-panel p-5 rounded-2xl flex flex-col justify-between">
        <div className="space-y-5">
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-purple-400" />
            <h3 className="text-base font-bold text-white">System Integrations</h3>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Status of external API feeds and integrations connected to the central command hub.
          </p>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between items-center p-2.5 bg-slate-900/40 border border-slate-800 rounded-lg">
              <span className="text-slate-400 flex items-center gap-1.5">
                <Wifi className="w-3.5 h-3.5 text-blue-400" />
                Municipal Transit APIs
              </span>
              <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">CONNECTED</span>
            </div>

            <div className="flex justify-between items-center p-2.5 bg-slate-900/40 border border-slate-800 rounded-lg">
              <span className="text-slate-400 flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5 text-amber-400" />
                FIFA Ticket DB Sync
              </span>
              <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">CONNECTED</span>
            </div>

            <div className="flex justify-between items-center p-2.5 bg-slate-900/40 border border-slate-800 rounded-lg">
              <span className="text-slate-400 flex items-center gap-1.5">
                <Settings className="w-3.5 h-3.5 text-purple-400" />
                Crowd Camera Feeds
              </span>
              <span className="text-[10px] font-bold text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded-full">8/24 DELAY</span>
            </div>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between text-[10px] text-slate-500">
          <span>Firmware Version: v4.2.1-lts</span>
          <span className="text-slate-400 font-mono">Build 2026-07</span>
        </div>
      </div>
    </div>
  );
}
