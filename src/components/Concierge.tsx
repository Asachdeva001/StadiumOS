'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useStore } from '@/store/useStore';
import { 
  Send, 
  Mic, 
  MicOff, 
  Sparkles, 
  Globe, 
  User, 
  Languages,
  Check
} from 'lucide-react';

interface ChatMessage {
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

const actionChips = [
  'Where is seat Section 112?',
  'Accessible wheelchair route',
  'Egress route with least crowd',
  'Match Day schedule details',
  'Bus departure schedules',
  'Local transportation guide'
];

const languageList = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Español' },
  { code: 'fr', name: 'Français' },
  { code: 'ar', name: 'العربية' },
  { code: 'de', name: 'Deutsch' }
];

export default function Concierge() {
  const { simulationState, transport } = useStore();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: 'assistant',
      text: 'Welcome to StadiumOS AI. I am your multilingual tournament assistant. How can I help you navigate the stadium or coordinate transport today?',
      timestamp: 'Just now'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [selectedLang, setSelectedLang] = useState('en');
  const chatBottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');

    // Generate responsive assistant answer with context of simulation conditions
    setTimeout(() => {
      let responseText = '';
      const query = text.toLowerCase();

      if (query.includes('seat') || query.includes('section')) {
        responseText = 'Your seat is located in Section 112. The fastest route is through Gate D. Due to current high volumes at Gate B, we advise taking the East outer boulevard corridor.';
      } else if (query.includes('wheelchair') || query.includes('accessible') || query.includes('access')) {
        responseText = 'Wheelchair route active: Proceed to Elevator 4 in the South Plaza. All ramps from Gate D are open and fully accessible. Security assistants are stationed at row access points.';
      } else if (query.includes('egress') || query.includes('exit') || query.includes('least crowd')) {
        if (simulationState.gateClosure) {
          responseText = 'ALERT: Gate B is currently CLOSED to ease egress flow. Please exit via Gate D (North-East corner) which has an estimated waiting time of only 4 minutes.';
        } else {
          responseText = 'Optimal Egress: We recommend exiting via Gate C (West Plaza). Current queue times are under 3 minutes, compared to Gate B which has a 12-minute backlog.';
        }
      } else if (query.includes('schedule') || query.includes('match') || query.includes('time')) {
        responseText = 'Group A Match: Argentina vs USA is currently live (34th min). The next scheduled match in the stadium is tomorrow, France vs Japan at 18:00 Local Time.';
      } else if (query.includes('bus') || query.includes('transport') || query.includes('metro')) {
        responseText = `Transit Status: Shuttle loop departures are running every ${transport.shuttleFrequencyMin} minutes from North Plaza Depot. Metro Line 1 is operating normally with no delays reported.`;
      } else {
        responseText = 'I have analyzed your query. Stadium systems are operating normally. Let me know if you would like me to map out navigation lines, arrange shuttle service, or query specific tournament rosters.';
      }

      // Add translation signature depending on language
      if (selectedLang === 'es') {
        responseText = '[Traducción AI] ' + responseText;
      } else if (selectedLang === 'fr') {
        responseText = '[Traduction AI] ' + responseText;
      } else if (selectedLang === 'ar') {
        responseText = '[ترجمة] ' + responseText;
      } else if (selectedLang === 'de') {
        responseText = '[AI-Übersetzung] ' + responseText;
      }

      setMessages(prev => [...prev, {
        sender: 'assistant',
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    }, 850);
  };

  const toggleRecording = () => {
    if (isRecording) {
      setIsRecording(false);
      // Simulate speech-to-text
      setInputText('Show wheelchair access route from Section 112');
    } else {
      setIsRecording(true);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] glass-panel rounded-2xl overflow-hidden">
      {/* Concierge Header */}
      <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-900/40">
        <div className="flex items-center gap-2.5">
          <div className="bg-blue-600/10 p-2 rounded-lg text-blue-400 border border-blue-500/20">
            <Sparkles className="w-4 h-4 animate-pulse" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-white">Multilingual AI Concierge</h3>
            <p className="text-[10px] text-slate-500">Multilingual voice & text assistance active</p>
          </div>
        </div>

        {/* Language Toggles */}
        <div className="flex items-center gap-1.5">
          <Languages className="w-3.5 h-3.5 text-slate-400" />
          <div className="flex bg-slate-900 border border-slate-800 rounded-lg p-0.5">
            {languageList.map((lang) => (
              <button
                key={lang.code}
                onClick={() => setSelectedLang(lang.code)}
                className={`text-[10px] font-semibold px-2 py-1 rounded-md transition ${
                  selectedLang === lang.code 
                    ? 'bg-blue-600/20 text-blue-400 border border-blue-500/10' 
                    : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                {lang.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 p-6 overflow-y-auto space-y-4">
        {messages.map((msg, index) => {
          const isAssistant = msg.sender === 'assistant';
          return (
            <div 
              key={index}
              className={`flex items-start gap-3.5 max-w-[80%] ${
                isAssistant ? 'mr-auto' : 'ml-auto flex-row-reverse'
              }`}
            >
              <div className={`p-2.5 rounded-lg border shrink-0 ${
                isAssistant 
                  ? 'bg-blue-500/10 border-blue-500/20 text-blue-400' 
                  : 'bg-slate-800 border-slate-700 text-slate-200'
              }`}>
                {isAssistant ? <Sparkles className="w-4 h-4" /> : <User className="w-4 h-4" />}
              </div>
              <div className="space-y-1">
                <div className={`p-3.5 rounded-2xl text-xs leading-relaxed ${
                  isAssistant 
                    ? 'bg-slate-900/60 border border-slate-800/80 text-slate-200' 
                    : 'bg-blue-600 text-white rounded-tr-none'
                }`}>
                  {msg.text}
                </div>
                <span className="text-[9px] text-slate-500 block px-1">
                  {msg.timestamp}
                </span>
              </div>
            </div>
          );
        })}
        <div ref={chatBottomRef} />
      </div>

      {/* Quick Action Chips */}
      <div className="px-6 py-2 border-t border-slate-800/40 flex gap-2 overflow-x-auto whitespace-nowrap bg-slate-950/20 scrollbar-none">
        {actionChips.map((chip, i) => (
          <button
            key={i}
            onClick={() => handleSend(chip)}
            className="text-[10px] font-semibold text-slate-400 bg-slate-900 border border-slate-800 hover:border-slate-700 hover:text-slate-200 transition px-3 py-1.5 rounded-full"
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Chat Input */}
      <div className="p-4 border-t border-slate-800 bg-slate-900/40">
        <form 
          onSubmit={(e) => {
            e.preventDefault();
            handleSend(inputText);
          }}
          className="flex items-center gap-3 bg-slate-950/60 border border-slate-800 rounded-xl px-4 py-2"
        >
          {/* Voice Input Button */}
          <button
            type="button"
            onClick={toggleRecording}
            className={`p-2 rounded-lg transition relative shrink-0 ${
              isRecording 
                ? 'bg-rose-600 text-white animate-pulse' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
            title={isRecording ? 'Listening... Click to send transcription' : 'Start Voice Input'}
          >
            {isRecording ? (
              <>
                <MicOff className="w-4 h-4" />
                <span className="absolute -top-1 -right-1 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
                </span>
              </>
            ) : (
              <Mic className="w-4 h-4" />
            )}
          </button>

          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={isRecording ? 'Listening... Speak now and press Mic to generate transcription' : 'Ask AI anything... (e.g. Where is section 112?)'}
            className="flex-1 bg-transparent border-0 outline-none text-xs text-white placeholder-slate-500"
          />

          <button
            type="submit"
            disabled={!inputText.trim()}
            className={`p-2 rounded-lg transition shrink-0 ${
              inputText.trim() 
                ? 'bg-blue-600 text-white hover:bg-blue-500 shadow-lg shadow-blue-500/20' 
                : 'text-slate-600 cursor-not-allowed'
            }`}
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
