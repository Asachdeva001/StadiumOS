'use client';

import React, { useState } from 'react';
import { useStore, Task } from '@/store/useStore';
import { 
  UserCheck, 
  Search, 
  BookOpen, 
  CheckCircle, 
  AlertCircle, 
  Languages, 
  Sparkles,
  Mic,
  ArrowRight
} from 'lucide-react';

const mockSOPDatabase = [
  {
    topic: 'Gate Crowd Congestion Control',
    steps: [
      '1. Position signage board 50m prior to entrance lanes.',
      '2. Notify security supervisor of flow diversion necessity.',
      '3. Redirect fans towards secondary open entrance corridors.'
    ]
  },
  {
    topic: 'Heat Exhaustion First Aid Response',
    steps: [
      '1. Move individual to shaded concourse area immediately.',
      '2. Administer cold packs and supply bottled water.',
      '3. Scout Section medic or call EMT Dispatch buggy if conscious levels drop.'
    ]
  },
  {
    topic: 'Auxiliary Elevator Failure Protocol',
    steps: [
      '1. Direct VIP/accessibility visitors to nearest access ramps.',
      '2. Dispatch supervisor to elevator mechanical room.',
      '3. Reassure passengers in cabin via intercom systems.'
    ]
  }
];

export default function VolunteerCopilot() {
  const { tasks, completeTask, addTask } = useStore();
  const [sopQuery, setSopQuery] = useState('');
  const [activeSop, setActiveSop] = useState<typeof mockSOPDatabase[0] | null>(null);
  
  // Translation Simulator
  const [translatingText, setTranslatingText] = useState('');
  const [translationResult, setTranslationResult] = useState('');
  const [langTarget, setLangTarget] = useState('es');

  // Report Form state
  const [reportTitle, setReportTitle] = useState('');
  const [reportLoc, setReportLoc] = useState('');

  const handleSopSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const found = mockSOPDatabase.find(s => s.topic.toLowerCase().includes(sopQuery.toLowerCase()));
    if (found) {
      setActiveSop(found);
    } else {
      setActiveSop(mockSOPDatabase[0]); // default
    }
  };

  const handleTranslate = () => {
    if (!translatingText) return;
    
    let result = '';
    if (langTarget === 'es') {
      result = 'Hola, el área de primeros auxilios más cercana se encuentra en la plaza este.';
    } else if (langTarget === 'fr') {
      result = 'Bonjour, le poste de premiers secours le plus proche se trouve sur la place est.';
    } else if (langTarget === 'ar') {
      result = 'مرحباً، أقرب مركز إسعافات أولية يقع في الساحة الشرقية.';
    } else if (langTarget === 'de') {
      result = 'Hallo, die nächste Erste-Hilfe-Station befindet sich auf dem Ostplatz.';
    }

    setTranslationResult(result);
  };

  const handleReportIncident = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportTitle || !reportLoc) return;

    addTask({
      title: `VERIFY REPORT: ${reportTitle}`,
      description: 'Volunteer reported incident. Verify site and report back to dispatcher.',
      location: reportLoc,
      status: 'pending',
      assignedTo: 'Carlos Santana',
      priority: 'medium',
      sopGuide: '1. Navigate to location. 2. Verify severity of issue. 3. Relay details to ops coordinator.'
    });

    setReportTitle('');
    setReportLoc('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-8rem)] overflow-y-auto pr-2 pb-6">
      
      {/* Volunteer task list checkoff */}
      <div className="glass-panel p-5 rounded-2xl flex flex-col justify-between">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-blue-400" />
            <h3 className="text-base font-bold text-white">My Active Tasks</h3>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Tournament coordinator assigned shift tasks. Mark completed to sync live command center.
          </p>

          <div className="space-y-3 max-h-80 overflow-y-auto">
            {tasks.filter(t => t.status !== 'completed').map((task) => (
              <div key={task.id} className="p-3 bg-slate-900/60 border border-slate-800 rounded-xl space-y-2">
                <div className="flex justify-between items-start">
                  <h4 className="text-xs font-bold text-slate-200">{task.title}</h4>
                  <span className={`text-[9px] px-1.5 py-0.5 rounded uppercase font-bold ${
                    task.priority === 'high' ? 'bg-red-500/10 text-red-400' : 'bg-slate-800 text-slate-400'
                  }`}>
                    {task.priority}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  {task.description}
                </p>
                <div className="flex justify-between items-center text-[10px] text-slate-500 border-t border-slate-800/40 pt-2">
                  <span>Loc: {task.location}</span>
                  <button
                    onClick={() => completeTask(task.id)}
                    className="text-blue-400 font-bold hover:underline flex items-center gap-1"
                  >
                    <CheckCircle className="w-3.5 h-3.5" />
                    Complete
                  </button>
                </div>
              </div>
            ))}

            {tasks.filter(t => t.status !== 'completed').length === 0 && (
              <div className="text-center py-6 text-xs text-slate-500 font-medium">
                No pending tasks. Great job!
              </div>
            )}
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between text-[10px] text-slate-500">
          <span>Shift Coordinator: Sarah Jenkins</span>
          <span className="text-emerald-400 font-bold">Shift: Active</span>
        </div>
      </div>

      {/* AI SOP Search Engine & Translator */}
      <div className="glass-panel p-5 rounded-2xl lg:col-span-2 space-y-6">
        {/* SOP Lookups */}
        <div className="space-y-3.5">
          <div className="flex justify-between items-center">
            <h4 className="text-xs font-bold text-slate-300 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-blue-400" />
              Volunteer SOP Guide Lookup
            </h4>
          </div>

          <form onSubmit={handleSopSearch} className="flex gap-2">
            <div className="flex-1 flex items-center bg-slate-950/60 border border-slate-800 rounded-xl px-3 py-1.5">
              <Search className="w-4 h-4 text-slate-500 mr-2" />
              <input
                type="text"
                value={sopQuery}
                onChange={(e) => setSopQuery(e.target.value)}
                placeholder="Search SOP (e.g. Congestion, Heat, Elevator)"
                className="bg-transparent border-0 outline-none text-xs text-white placeholder-slate-600 w-full"
              />
            </div>
            <button 
              type="submit"
              className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs px-4 rounded-xl transition"
            >
              Search
            </button>
          </form>

          {activeSop ? (
            <div className="p-3 bg-slate-900/60 border border-slate-800 rounded-xl space-y-2">
              <span className="text-[10px] font-bold text-slate-500 uppercase block">{activeSop.topic}</span>
              <div className="space-y-1 text-xs text-slate-300">
                {activeSop.steps.map((step, idx) => (
                  <p key={idx}>{step}</p>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-[11px] text-slate-500">
              Type keywords above to fetch official FIFA standard operating guidelines.
            </div>
          )}
        </div>

        {/* Translation Assistant */}
        <div className="border-t border-slate-800/60 pt-4 space-y-3">
          <h4 className="text-xs font-bold text-slate-300 flex items-center gap-2">
            <Languages className="w-4 h-4 text-purple-400" />
            Voice & Text Conversation Translator
          </h4>
          <div className="flex gap-2">
            <textarea
              value={translatingText}
              onChange={(e) => setTranslatingText(e.target.value)}
              placeholder="Type or dictate fan inquiry: (e.g. Where is first aid station?)"
              className="flex-1 bg-slate-950/80 border border-slate-800 text-xs text-white p-2 rounded-xl outline-none resize-none h-12"
            />
            <div className="flex flex-col gap-2">
              <select
                value={langTarget}
                onChange={(e) => setLangTarget(e.target.value)}
                className="bg-slate-950 border border-slate-800 text-xs text-slate-300 p-1.5 rounded"
              >
                <option value="es">Español</option>
                <option value="fr">Français</option>
                <option value="ar">العربية</option>
                <option value="de">Deutsch</option>
              </select>
              <button
                onClick={handleTranslate}
                className="bg-purple-600 hover:bg-purple-500 text-white font-bold text-[10px] py-1 px-2.5 rounded transition"
              >
                Translate
              </button>
            </div>
          </div>
          {translationResult && (
            <div className="p-3 bg-purple-500/10 border border-purple-500/20 rounded-xl text-xs text-purple-200">
              <strong>Translated Output:</strong> {translationResult}
            </div>
          )}
        </div>

        {/* Incident quick reporter */}
        <div className="border-t border-slate-800/60 pt-4">
          <h4 className="text-xs font-bold text-slate-300 mb-2">Fast Report Field Incident</h4>
          <form onSubmit={handleReportIncident} className="flex gap-2">
            <input
              type="text"
              value={reportTitle}
              onChange={(e) => setReportTitle(e.target.value)}
              placeholder="Incident Details (e.g. Spill section 112)"
              className="flex-1 bg-slate-950/80 border border-slate-800 text-xs text-white p-2 rounded-xl outline-none"
            />
            <input
              type="text"
              value={reportLoc}
              onChange={(e) => setReportLoc(e.target.value)}
              placeholder="Section / Gate"
              className="bg-slate-950/80 border border-slate-800 text-xs text-white p-2 rounded-xl outline-none w-32"
            />
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs px-4 rounded-xl transition"
            >
              Report
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
