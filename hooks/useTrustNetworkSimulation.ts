import { useEffect, useReducer, useState, useCallback } from 'react';
import type { SimulationParams } from '../types';
import {
  createInitialNodes,
  stepNetwork,
  calculateStats,
  updateTrustHistory
} from '../simulation/engine';

const DEFAULT_PARAMS: SimulationParams = {
  nodeCount: 12,
  trustDecay: 0.02,
  trustRecovery: 0.005,
  antisocialImpact: 0.08,
  trustThreshold: 0.5
};

const createInitialState = (params: SimulationParams) => {
  const nodes = createInitialNodes(params);
  const { stats, connections } = calculateStats(nodes, params);
  const trustHistory = updateTrustHistory(stats.avgTrust, 0, []);

  return {
    nodes,
    step: 0,
    stats,
    trustHistory,
    connections
  } as const;
};

type SimulationState = ReturnType<typeof createInitialState>;

type SimulationAction =
  | { type: 'RESET'; params: SimulationParams }
  | { type: 'STEP'; params: SimulationParams }
  | { type: 'RECALCULATE_STATS'; params: SimulationParams };

const simulationReducer = (state: SimulationState, action: SimulationAction): SimulationState => {
  switch (action.type) {
    case 'RESET':
      return createInitialState(action.params);
    case 'STEP': {
      const nextNodes = stepNetwork(state.nodes, action.params);
      const nextStep = state.step + 1;
      const { stats, connections } = calculateStats(nextNodes, action.params);
      const trustHistory = updateTrustHistory(stats.avgTrust, nextStep, state.trustHistory);

      return {
        nodes: nextNodes,
        step: nextStep,
        stats,
        trustHistory,
        connections
      } as const;
    }
    case 'RECALCULATE_STATS': {
      const { stats, connections } = calculateStats(state.nodes, action.params);
      return {
        ...state,
        stats,
        connections
      } as const;
    }
    default:
      return state;
  }
};

export const useTrustNetworkSimulation = () => {
  const [params, setParamsState] = useState<SimulationParams>(DEFAULT_PARAMS);
  const [isRunning, setIsRunning] = useState(false);
  const [state, dispatch] = useReducer(
    simulationReducer,
    DEFAULT_PARAMS,
    createInitialState
  );

  useEffect(() => {
    dispatch({ type: 'RESET', params });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.nodeCount]);

  useEffect(() => {
    dispatch({ type: 'RECALCULATE_STATS', params });
  }, [params.trustThreshold]);

  useEffect(() => {
    if (!isRunning) {
      return undefined;
    }

    const interval = setInterval(() => {
      dispatch({ type: 'STEP', params });
    }, 300);

    return () => clearInterval(interval);
  }, [isRunning, params]);

  const setParams = useCallback((updates: Partial<SimulationParams>) => {
    setParamsState(prev => ({ ...prev, ...updates }));
  }, []);

  const toggleRunning = useCallback(() => {
    setIsRunning(prev => !prev);
  }, []);

  const resetSimulation = useCallback(() => {
    dispatch({ type: 'RESET', params });
  }, [params]);

  return {
    params,
    setParams,
    isRunning,
    toggleRunning,
    resetSimulation,
    step: state.step,
    nodes: state.nodes,
    stats: state.stats,
    trustHistory: state.trustHistory,
    connections: state.connections,
    trustThreshold: params.trustThreshold
  };
};
