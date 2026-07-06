'use client';

import React, { useEffect } from 'react';
import { useStore } from '@/store/useStore';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';

// View Imports
import CommandCenter from '@/components/CommandCenter';
import Concierge from '@/components/Concierge';
import IndoorNavigation from '@/components/IndoorNavigation';
import CrowdIntelligence from '@/components/CrowdIntelligence';
import OperationsView from '@/components/OperationsView';
import TransportPlanner from '@/components/TransportPlanner';
import EmergencySystem from '@/components/EmergencySystem';
import VolunteerCopilot from '@/components/VolunteerCopilot';
import AccessibilityUI from '@/components/AccessibilityUI';
import SustainabilityUI from '@/components/SustainabilityUI';
import SettingsUI from '@/components/SettingsUI';

export default function Home() {
  const { activeTab, accessibilitySettings, triggerMockUpdates } = useStore();

  // Trigger simulated live sensor status streams every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      triggerMockUpdates();
    }, 5000);
    return () => clearInterval(timer);
  }, [triggerMockUpdates]);

  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard':
        return <CommandCenter />;
      case 'concierge':
        return <Concierge />;
      case 'navigation':
        return <IndoorNavigation />;
      case 'crowd':
        return <CrowdIntelligence />;
      case 'operations':
        return <OperationsView />;
      case 'transport':
        return <TransportPlanner />;
      case 'emergency':
        return <EmergencySystem />;
      case 'volunteers':
        return <VolunteerCopilot />;
      case 'accessibility':
        return <AccessibilityUI />;
      case 'sustainability':
        return <SustainabilityUI />;
      case 'settings':
        return <SettingsUI />;
      default:
        return <CommandCenter />;
    }
  };

  return (
    <div className={`flex h-screen overflow-hidden bg-slate-950 font-sans text-slate-100 ${
      accessibilitySettings.highContrast ? 'border-4 border-blue-500' : ''
    } ${
      accessibilitySettings.largeText ? 'text-lg' : 'text-sm'
    }`}>
      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Command Console area */}
      <div className="flex-1 flex flex-col min-w-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
        <Header />
        
        <main className="flex-1 p-6 overflow-hidden relative">
          {/* Subtle background ambient mesh glow */}
          <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] rounded-full bg-blue-600/10 blur-[120px] pointer-events-none"></div>
          <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] rounded-full bg-purple-600/10 blur-[120px] pointer-events-none"></div>

          {/* Active Router View */}
          <div className="relative z-1 h-full">
            {renderActiveView()}
          </div>
        </main>
      </div>
    </div>
  );
}
