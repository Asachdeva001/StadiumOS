import { create } from 'zustand';

export type UserRole = 'fan' | 'ops' | 'volunteer' | 'security';
export type ActiveTab = 
  | 'dashboard'
  | 'concierge'
  | 'navigation'
  | 'crowd'
  | 'operations'
  | 'transport'
  | 'emergency'
  | 'volunteers'
  | 'accessibility'
  | 'sustainability'
  | 'settings';

export interface Incident {
  id: string;
  type: 'fire' | 'medical' | 'security' | 'weather' | 'missing_child' | 'other';
  title: string;
  severity: 'low' | 'medium' | 'high';
  location: string;
  status: 'reported' | 'dispatching' | 'on-scene' | 'resolved';
  time: string;
  summary: string;
  recommendation: string;
  assignedStaff?: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  location: string;
  status: 'pending' | 'in-progress' | 'completed';
  assignedTo: string;
  priority: 'low' | 'medium' | 'high';
  sopGuide: string;
}

export interface SimulationState {
  gateClosure: boolean;
  heavyRain: boolean;
  medicalEmergency: boolean;
  transportDelays: boolean;
  crowdSurge: boolean;
  powerOutage: boolean;
}

export interface WeatherInfo {
  temp: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  forecast: string;
}

export interface TransportStatus {
  metroLineStatus: 'normal' | 'delayed' | 'suspended';
  shuttleFrequencyMin: number;
  parkingOccupancyPercent: number;
  trafficDelayMin: number;
}

interface AppState {
  currentRole: UserRole;
  activeTab: ActiveTab;
  simulationState: SimulationState;
  incidents: Incident[];
  tasks: Task[];
  alerts: string[];
  weather: WeatherInfo;
  transport: TransportStatus;
  accessibilitySettings: {
    highContrast: boolean;
    largeText: boolean;
    audioGuide: boolean;
  };
  navigationQuery: string;
  navigationResult: {
    route: string[];
    distance: string;
    eta: string;
    warning?: string;
  } | null;
  
  // Actions
  setRole: (role: UserRole) => void;
  setActiveTab: (tab: ActiveTab) => void;
  toggleSimulation: (key: keyof SimulationState) => void;
  resetSimulation: () => void;
  addIncident: (incident: Omit<Incident, 'id' | 'time'>) => void;
  resolveIncident: (id: string) => void;
  updateIncidentStatus: (id: string, status: Incident['status']) => void;
  addTask: (task: Omit<Task, 'id'>) => void;
  completeTask: (id: string) => void;
  addAlert: (alert: string) => void;
  clearAlerts: () => void;
  setAccessibilitySetting: (key: 'highContrast' | 'largeText' | 'audioGuide', value: boolean) => void;
  setNavigationQuery: (query: string) => void;
  setNavigationResult: (result: AppState['navigationResult']) => void;
  triggerMockUpdates: () => void;
}

const initialIncidents: Incident[] = [
  {
    id: 'inc-1',
    type: 'medical',
    title: 'Heat Exhaustion',
    severity: 'medium',
    location: 'Section 114, Row F',
    status: 'on-scene',
    time: '2 mins ago',
    summary: 'Fan collapsed due to heat exhaustion in the lower tier. First-aid dispatch responded.',
    recommendation: 'Deploy cooling packs. Operational team suggests distributing bottled water in East Plaza.',
    assignedStaff: 'John Doe (Medic)'
  },
  {
    id: 'inc-2',
    type: 'security',
    title: 'Gate Crowd Congestion',
    severity: 'high',
    location: 'Gate B Entrance',
    status: 'reported',
    time: '5 mins ago',
    summary: 'Turnstile technical fault has caused tailbacks extending 150m into the boulevard.',
    recommendation: 'Gate B will exceed capacity in 15 minutes. Open Gate D and redirect visitors through North Entrance.',
    assignedStaff: 'Sarah Jenkins (Security Lead)'
  },
  {
    id: 'inc-3',
    type: 'weather',
    title: 'Storm Watch Warning',
    severity: 'low',
    location: 'Stadium-wide',
    status: 'reported',
    time: '15 mins ago',
    summary: 'Regional weather service indicates light thunder cells approaching from North-West.',
    recommendation: 'Monitor radar. Prepare indoor concourse areas for shelter if lightning reaches within 5 miles.',
  }
];

const initialTasks: Task[] = [
  {
    id: 'task-1',
    title: 'Redirect Flow at Gate B',
    description: 'Establish signboards and guide fans away from Gate B queue to Gate D.',
    location: 'Outer Plaza, Gate B',
    status: 'in-progress',
    assignedTo: 'Alex Mercer',
    priority: 'high',
    sopGuide: '1. Position yourself 50m ahead of Gate B entrance. 2. Present the neon Gate D direction boards. 3. Direct incoming visitors to the right pathway.'
  },
  {
    id: 'task-2',
    title: 'Assist Wheelchair Fan',
    description: 'Meet fan at Section 204 elevator and escort to accessible seating in Section 102.',
    location: 'Section 204 Elevator',
    status: 'pending',
    assignedTo: 'Mariana Lopez',
    priority: 'medium',
    sopGuide: '1. Greet user and check ticket eligibility. 2. Verify accessible elevator availability. 3. Escort via East accessible corridor.'
  },
  {
    id: 'task-3',
    title: 'Inspect Waste Bin E-4',
    description: 'Waste sensor reports 95% full. Verify cleaning agent has emptied or request swap.',
    location: 'East Plaza Concourse',
    status: 'completed',
    assignedTo: 'Carlos Santana',
    priority: 'low',
    sopGuide: '1. Navigate to Waste Station E-4. 2. Scan bin barcode. 3. If full, toggle bin swap via app.'
  }
];

export const useStore = create<AppState>((set) => ({
  currentRole: 'ops',
  activeTab: 'dashboard',
  simulationState: {
    gateClosure: false,
    heavyRain: false,
    medicalEmergency: false,
    transportDelays: false,
    crowdSurge: false,
    powerOutage: false
  },
  incidents: initialIncidents,
  tasks: initialTasks,
  alerts: ['High crowd density predicted at Gate B. Redirection advice active.'],
  weather: {
    temp: 24,
    condition: 'Partly Cloudy',
    humidity: 62,
    windSpeed: 14,
    forecast: 'Thunderstorm potential later this evening'
  },
  transport: {
    metroLineStatus: 'normal',
    shuttleFrequencyMin: 5,
    parkingOccupancyPercent: 78,
    trafficDelayMin: 8
  },
  accessibilitySettings: {
    highContrast: false,
    largeText: false,
    audioGuide: false
  },
  navigationQuery: '',
  navigationResult: null,

  setRole: (role) => set({ currentRole: role }),
  setActiveTab: (tab) => set({ activeTab: tab }),
  toggleSimulation: (key) => set((state) => {
    const nextState = { ...state.simulationState, [key]: !state.simulationState[key] };
    
    // Dynamically adjust incidents, alerts, and recommendations based on simulator settings
    let updatedIncidents = [...state.incidents];
    let updatedAlerts = [...state.alerts];
    let updatedTransport = { ...state.transport };
    let updatedWeather = { ...state.weather };

    if (key === 'heavyRain') {
      if (nextState.heavyRain) {
        updatedWeather.condition = 'Heavy Rain';
        updatedWeather.temp = 19;
        updatedAlerts.push('Heavy downpour active. Concourse shelters opened.');
        updatedIncidents.push({
          id: 'inc-rain',
          type: 'weather',
          title: 'Heavy Rainfall Surge',
          severity: 'medium',
          location: 'Plaza Area',
          status: 'reported',
          time: 'Just now',
          summary: 'Rainfall exceeds 15mm/hr. Fan movement slowing down outside.',
          recommendation: 'Recommend fans stay inside stadium roof lines; open concourse gates C and D.'
        });
      } else {
        updatedWeather.condition = 'Partly Cloudy';
        updatedWeather.temp = 24;
        updatedAlerts = updatedAlerts.filter(a => !a.includes('Heavy downpour'));
        updatedIncidents = updatedIncidents.filter(i => i.id !== 'inc-rain');
      }
    }

    if (key === 'gateClosure') {
      if (nextState.gateClosure) {
        updatedAlerts.push('Gate B CLOSED due to crowd capacity limit.');
        updatedTransport.parkingOccupancyPercent = 95;
        updatedIncidents.push({
          id: 'inc-gate-close',
          type: 'security',
          title: 'Emergency Gate B Closure',
          severity: 'high',
          location: 'Gate B Boulevard',
          status: 'on-scene',
          time: 'Just now',
          summary: 'Gate B closed to balance intake. Dynamic rerouting activated.',
          recommendation: 'Route all arriving shuttle buses to West Entrance Plaza immediately.'
        });
      } else {
        updatedAlerts = updatedAlerts.filter(a => !a.includes('Gate B CLOSED'));
        updatedIncidents = updatedIncidents.filter(i => i.id !== 'inc-gate-close');
      }
    }

    if (key === 'powerOutage') {
      if (nextState.powerOutage) {
        updatedAlerts.push('CRITICAL: Section 300 Lower Tier Auxiliary Power Engaged.');
        updatedIncidents.push({
          id: 'inc-power',
          type: 'fire',
          title: 'Auxiliary Power Failure',
          severity: 'high',
          location: 'Section 312-315',
          status: 'reported',
          time: 'Just now',
          summary: 'Main substation trip detected. Backup generators activated successfully.',
          recommendation: 'Limit elevator operations to VIP zones; dispatch electrician crew to Substation B.'
        });
      } else {
        updatedAlerts = updatedAlerts.filter(a => !a.includes('Auxiliary Power'));
        updatedIncidents = updatedIncidents.filter(i => i.id !== 'inc-power');
      }
    }

    if (key === 'crowdSurge') {
      if (nextState.crowdSurge) {
        updatedAlerts.push('WARNING: Severe crowd density detected at Metro exit plaza.');
        updatedIncidents.push({
          id: 'inc-surge',
          type: 'security',
          title: 'Metro Plaza Crowd Surge',
          severity: 'high',
          location: 'Metro Station Exit Plaza',
          status: 'dispatching',
          time: 'Just now',
          summary: 'Over 8,000 fans arriving per 10 minutes. Flow control barriers required.',
          recommendation: 'Deploy staff to hold entry queues at Station Entrance. Slow escalators.'
        });
      } else {
        updatedAlerts = updatedAlerts.filter(a => !a.includes('Metro exit plaza'));
        updatedIncidents = updatedIncidents.filter(i => i.id !== 'inc-surge');
      }
    }

    return {
      simulationState: nextState,
      incidents: updatedIncidents,
      alerts: updatedAlerts,
      transport: updatedTransport,
      weather: updatedWeather
    };
  }),
  
  resetSimulation: () => set({
    simulationState: {
      gateClosure: false,
      heavyRain: false,
      medicalEmergency: false,
      transportDelays: false,
      crowdSurge: false,
      powerOutage: false
    },
    weather: {
      temp: 24,
      condition: 'Partly Cloudy',
      humidity: 62,
      windSpeed: 14,
      forecast: 'Thunderstorm potential later this evening'
    },
    transport: {
      metroLineStatus: 'normal',
      shuttleFrequencyMin: 5,
      parkingOccupancyPercent: 78,
      trafficDelayMin: 8
    },
    alerts: ['High crowd density predicted at Gate B. Redirection advice active.']
  }),

  addIncident: (incident) => set((state) => ({
    incidents: [
      {
        ...incident,
        id: `inc-${Date.now()}`,
        time: 'Just now'
      },
      ...state.incidents
    ]
  })),

  resolveIncident: (id) => set((state) => ({
    incidents: state.incidents.map(inc => inc.id === id ? { ...inc, status: 'resolved' } : inc)
  })),

  updateIncidentStatus: (id, status) => set((state) => ({
    incidents: state.incidents.map(inc => inc.id === id ? { ...inc, status } : inc)
  })),

  addTask: (task) => set((state) => ({
    tasks: [
      {
        ...task,
        id: `task-${Date.now()}`
      },
      ...state.tasks
    ]
  })),

  completeTask: (id) => set((state) => ({
    tasks: state.tasks.map(t => t.id === id ? { ...t, status: 'completed' } : t)
  })),

  addAlert: (alert) => set((state) => ({
    alerts: [...state.alerts, alert]
  })),

  clearAlerts: () => set({ alerts: [] }),

  setAccessibilitySetting: (key, value) => set((state) => ({
    accessibilitySettings: {
      ...state.accessibilitySettings,
      [key]: value
    }
  })),

  setNavigationQuery: (query) => set({ navigationQuery: query }),
  setNavigationResult: (result) => set({ navigationResult: result }),
  
  triggerMockUpdates: () => set((state) => {
    const rand = Math.random();
    const parkingDiff = Math.floor(Math.random() * 3) - 1;
    const newParking = Math.min(Math.max(state.transport.parkingOccupancyPercent + parkingDiff, 10), 100);
    const newShuttle = Math.max(state.transport.shuttleFrequencyMin + (rand > 0.85 ? (Math.random() > 0.5 ? 1 : -1) : 0), 2);
    
    return {
      transport: {
        ...state.transport,
        parkingOccupancyPercent: newParking,
        shuttleFrequencyMin: newShuttle
      }
    };
  })
})));
