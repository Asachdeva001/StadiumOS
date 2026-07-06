'use client';

import React from 'react';
import { useStore, UserRole } from '@/store/useStore';
import { 
  Bell, 
  Cloud, 
  Sun, 
  Eye, 
  EyeOff, 
  Volume2, 
  VolumeX,
  Sparkles,
  ShieldAlert
} from 'lucide-react';

export default function Header() {
  const { 
    currentRole, 
    setRole, 
    alerts, 
    weather, 
    accessibilitySettings, 
    setAccessibilitySetting 
  } = useStore();

  const rolesList: { id: UserRole; label: string; color: string }[] = [
    { id: 'fan', label: 'Fan View', color: 'bg-blue-600 border-blue-500' },
    { id: 'ops', label: 'Operations Team', color: 'bg-purple-600 border-purple-500' },
    { id: 'volunteer', label: 'Volunteer Copilot', color: 'bg-emerald-600 border-emerald-500' },
    { id: 'security', label: 'Security Command', color: 'bg-rose-600 border-rose-500' },
  ];

  return (
    <header className="h-16 glass-panel border-b border-slate-800 flex items-center justify-between px-6 z-10 shrink-0">
      {/* Tournament Game Ticker / Weather */}
      <div className="flex items-center gap-6">
        <div className="hidden md:flex items-center gap-2.5 bg-slate-900/60 px-3.5 py-1.5 rounded-full border border-slate-800">
          <span className="flex h-1.5 w-1.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-red-500"></span>
          </span>
          <span className="text-[11px] font-bold text-slate-400">LIVE MATCH:</span>
          <span className="text-[11px] font-semibold text-slate-200">ARGENTINA vs USA — Group A (34&apos;)</span>
          <span className="text-[11px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
            2 - 1
          </span>
        </div>

        {/* Quick Weather View */}
        <div className="flex items-center gap-2 text-slate-400 text-xs bg-slate-900/60 px-3.5 py-1.5 rounded-full border border-slate-800">
          {weather.condition === 'Heavy Rain' ? (
            <Cloud className="w-3.5 h-3.5 text-blue-400 animate-bounce" />
          ) : (
            <Sun className="w-3.5 h-3.5 text-amber-400" />
          )}
          <span>{weather.temp}°C</span>
          <span className="text-[10px] text-slate-500">|</span>
          <span>{weather.condition}</span>
        </div>
      </div>

      {/* Role Picker & Accessibility Controls */}
      <div className="flex items-center gap-4">
        {/* Role Select Dropdown */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500 font-medium hidden lg:inline">Active Console:</span>
          <select
            value={currentRole}
            onChange={(e) => setRole(e.target.value as UserRole)}
            className="bg-slate-900/80 border border-slate-800 text-slate-200 text-xs rounded-lg py-1.5 px-3 focus:outline-none focus:border-blue-500 transition cursor-pointer"
          >
            {rolesList.map((r) => (
              <option key={r.id} value={r.id}>
                {r.label}
              </option>
            ))}
          </select>
        </div>

        {/* Accessibility System Controls */}
        <div className="flex items-center gap-1 bg-slate-900/60 p-1 rounded-lg border border-slate-800">
          <button
            onClick={() => setAccessibilitySetting('highContrast', !accessibilitySettings.highContrast)}
            className={`p-1.5 rounded-md transition ${
              accessibilitySettings.highContrast 
                ? 'bg-blue-600/35 text-blue-400' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
            title="High Contrast Mode"
          >
            {accessibilitySettings.highContrast ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setAccessibilitySetting('audioGuide', !accessibilitySettings.audioGuide)}
            className={`p-1.5 rounded-md transition ${
              accessibilitySettings.audioGuide 
                ? 'bg-blue-600/35 text-blue-400' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
            title="Audio Guidance System"
          >
            {accessibilitySettings.audioGuide ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setAccessibilitySetting('largeText', !accessibilitySettings.largeText)}
            className={`p-1.5 rounded-md text-xs font-black transition ${
              accessibilitySettings.largeText 
                ? 'bg-blue-600/35 text-blue-400' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
            title="Toggle Large Text Size"
          >
            A+
          </button>
        </div>

        {/* Alert Ticker Bell */}
        <div className="relative">
          <button className="p-2 bg-slate-900/60 border border-slate-800 rounded-lg text-slate-400 hover:text-slate-200 transition">
            {alerts.length > 0 ? (
              <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-4 w-4 bg-rose-500 text-[9px] font-bold text-white items-center justify-center">
                  {alerts.length}
                </span>
              </span>
            ) : null}
            <Bell className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
