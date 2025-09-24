export interface SimulationParams {
  nodeCount: number;
  trustDecay: number;
  trustRecovery: number;
  antisocialImpact: number;
  trustThreshold: number;
}

export interface TrustNode {
  id: number;
  x: number;
  y: number;
  isAntisocial: boolean;
  trust: Record<number, number>;
  performance: number;
  isolated: boolean;
}

export interface TrustConnection {
  from: number;
  to: number;
  trustLevel: number;
  fromNode: TrustNode;
  toNode: TrustNode;
}

export interface SimulationStats {
  avgTrust: number;
  totalConnections: number;
  healthyConnections: number;
  unhealthyConnections: number;
}

export interface TrustHistoryEntry {
  step: number;
  trustLevel: number;
}

export interface SimulationState {
  nodes: TrustNode[];
  step: number;
  stats: SimulationStats;
  trustHistory: TrustHistoryEntry[];
  connections: TrustConnection[];
}
