import { useStore } from '../store/useStore';

describe('StadiumOS AI Zustand Store Tests', () => {
  beforeEach(() => {
    useStore.getState().resetSimulation();
  });

  test('should default to ops view role', () => {
    const state = useStore.getState();
    expect(state.currentRole).toBe('ops');
  });

  test('should change user role correctly', () => {
    const { setRole } = useStore.getState();
    setRole('fan');
    expect(useStore.getState().currentRole).toBe('fan');
  });

  test('should toggle simulation state parameter and impact alerts', () => {
    const { toggleSimulation } = useStore.getState();
    
    // Toggle rain on
    toggleSimulation('heavyRain');
    let state = useStore.getState();
    expect(state.simulationState.heavyRain).toBe(true);
    expect(state.weather.condition).toBe('Heavy Rain');
    
    // Toggle rain off
    toggleSimulation('heavyRain');
    state = useStore.getState();
    expect(state.simulationState.heavyRain).toBe(false);
  });

  test('should add incidents successfully', () => {
    const { addIncident } = useStore.getState();
    addIncident({
      type: 'medical',
      title: 'Test Heat Exhaustion Incident',
      severity: 'medium',
      location: 'Section 104',
      status: 'reported',
      summary: 'Fan requires assistance.',
      recommendation: 'Send cooling packs.'
    });

    const state = useStore.getState();
    expect(state.incidents.length).toBeGreaterThan(3);
    expect(state.incidents[0].title).toBe('Test Heat Exhaustion Incident');
  });
});
