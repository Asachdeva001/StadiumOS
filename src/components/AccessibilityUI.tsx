'use client';

import React, { useState } from 'react';
import { useStore } from '@/store/useStore';
import { 
  Accessibility, 
  Eye, 
  Volume2, 
  Sparkles,
  Camera,
  Layers,
  ArrowRight,
  EyeOff
} from 'lucide-react';

export default function AccessibilityUI() {
  const { accessibilitySettings, setAccessibilitySetting } = useStore();
  const [sceneText, setSceneText] = useState('Position your phone camera towards the stadium promenade to generate AI descriptions.');
  const [analyzing, setAnalyzing] = useState(false);

  const triggerCameraScan = () => {
    setAnalyzing(true);
    setSceneText('Analyzing stream frames...');
    setTimeout(() => {
      setAnalyzing(false);
      setSceneText('AI Scene Description: Gate D entrance walkway is clear of obstructions. The accessible wheelchair ramp is located 15 meters directly ahead. Elevators to upper tier sections 201-205 are immediately to your right.');
    }, 1200);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-8rem)] overflow-y-auto pr-2 pb-6">
      
      {/* Settings Grid Panel */}
      <div className="glass-panel p-5 rounded-2xl flex flex-col justify-between">
        <div className="space-y-5">
          <div className="flex items-center gap-2">
            <Accessibility className="w-5 h-5 text-blue-400" />
            <h3 className="text-base font-bold text-white">Accessibility Engine</h3>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Configure accessibility modes. Toggles immediately affect layout rendering systems, sound synthesis engines, and navigation directions.
          </p>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-3.5 bg-slate-900/60 border border-slate-800 rounded-xl">
              <div>
                <h4 className="text-xs font-bold text-slate-200">High Contrast Mode</h4>
                <p className="text-[10px] text-slate-500">Increases boundary line highlights</p>
              </div>
              <button
                onClick={() => setAccessibilitySetting('highContrast', !accessibilitySettings.highContrast)}
                className={`text-xs px-3 py-1.5 rounded-lg font-bold transition ${
                  accessibilitySettings.highContrast 
                    ? 'bg-blue-600/20 text-blue-400 border border-blue-500/20' 
                    : 'bg-slate-950 border border-slate-800 text-slate-500'
                }`}
              >
                {accessibilitySettings.highContrast ? 'ACTIVE' : 'OFF'}
              </button>
            </div>

            <div className="flex items-center justify-between p-3.5 bg-slate-900/60 border border-slate-800 rounded-xl">
              <div>
                <h4 className="text-xs font-bold text-slate-200">Large Font Layout</h4>
                <p className="text-[10px] text-slate-500">Scale readable texts to 125%</p>
              </div>
              <button
                onClick={() => setAccessibilitySetting('largeText', !accessibilitySettings.largeText)}
                className={`text-xs px-3 py-1.5 rounded-lg font-bold transition ${
                  accessibilitySettings.largeText 
                    ? 'bg-blue-600/20 text-blue-400 border border-blue-500/20' 
                    : 'bg-slate-950 border border-slate-800 text-slate-500'
                }`}
              >
                {accessibilitySettings.largeText ? 'ACTIVE' : 'OFF'}
              </button>
            </div>

            <div className="flex items-center justify-between p-3.5 bg-slate-900/60 border border-slate-800 rounded-xl">
              <div>
                <h4 className="text-xs font-bold text-slate-200">Audio Navigation Loop</h4>
                <p className="text-[10px] text-slate-500">Enable screen reader voiceovers</p>
              </div>
              <button
                onClick={() => setAccessibilitySetting('audioGuide', !accessibilitySettings.audioGuide)}
                className={`text-xs px-3 py-1.5 rounded-lg font-bold transition ${
                  accessibilitySettings.audioGuide 
                    ? 'bg-blue-600/20 text-blue-400 border border-blue-500/20' 
                    : 'bg-slate-950 border border-slate-800 text-slate-500'
                }`}
              >
                {accessibilitySettings.audioGuide ? 'ACTIVE' : 'OFF'}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between text-[10px] text-slate-500">
          <span>Haptic feedback engine: Enabled</span>
          <span className="text-emerald-400 font-bold">ADA Compliant</span>
        </div>
      </div>

      {/* AI Live Scene Descriptor */}
      <div className="glass-panel p-5 rounded-2xl lg:col-span-2 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Camera className="w-5 h-5 text-purple-400" />
            <h3 className="text-base font-bold text-white">AI Vision: Scene Descriptor</h3>
          </div>
          <span className="text-[10px] text-slate-500 font-bold">LENS V4 ACTIVE</span>
        </div>
        <p className="text-xs text-slate-400 leading-relaxed">
          Assists visually impaired spectators. Simulates telephone camera capture to summarize walkways, gate signs, and elevator locations in real-time.
        </p>

        {/* Video simulation placeholder */}
        <div className="relative aspect-video rounded-xl bg-slate-950 border border-slate-800 flex flex-col items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent z-1"></div>
          
          <div className="z-10 text-center space-y-3 p-6 max-w-md">
            <p className={`text-xs font-semibold leading-relaxed ${analyzing ? 'text-blue-400 animate-pulse' : 'text-slate-200'}`}>
              {sceneText}
            </p>
            {!analyzing && (
              <button 
                onClick={triggerCameraScan}
                className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs py-2 px-4 rounded-lg flex items-center justify-center gap-1.5 transition mx-auto shadow-lg shadow-blue-500/10"
              >
                <Camera className="w-3.5 h-3.5" />
                Scan Promenade Area
              </button>
            )}
          </div>
        </div>

        {/* Accessibility features list */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-xl space-y-2">
            <h4 className="text-xs font-bold text-slate-300">Sign-Language Support</h4>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Virtual avatar sign translation widget available in video chat settings. (Integration API placeholder active)
            </p>
          </div>
          <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-xl space-y-2">
            <h4 className="text-xs font-bold text-slate-300">Audio Guides Available</h4>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Detailed audios for all stadium entrances, concessions, restrooms, and match schedules are pre-cached.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
