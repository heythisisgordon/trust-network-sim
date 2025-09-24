import type {
  SimulationParams,
  TrustNode,
  SimulationStats,
  TrustHistoryEntry,
  TrustConnection
} from '../types';

const CANVAS_CENTER_X = 300;
const CANVAS_CENTER_Y = 200;
const NETWORK_RADIUS = 150;
const MAX_HISTORY_LENGTH = 100;

type RandomFn = () => number;

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

export const createInitialNodes = (params: SimulationParams): TrustNode[] => {
  const nodes: TrustNode[] = [];

  for (let i = 0; i < params.nodeCount; i += 1) {
    const angle = (2 * Math.PI * i) / params.nodeCount;
    nodes.push({
      id: i,
      x: Math.cos(angle) * NETWORK_RADIUS + CANVAS_CENTER_X,
      y: Math.sin(angle) * NETWORK_RADIUS + CANVAS_CENTER_Y,
      isAntisocial: i === 0,
      trust: {},
      performance: 1,
      isolated: false
    });
  }

  nodes.forEach(node => {
    nodes.forEach(other => {
      if (node.id !== other.id) {
        node.trust[other.id] = 1;
      }
    });
  });

  return nodes;
};

export const deriveConnections = (nodes: TrustNode[]): TrustConnection[] => {
  const connections: TrustConnection[] = [];

  nodes.forEach(node => {
    Object.entries(node.trust).forEach(([otherId, trustLevel]) => {
      const targetId = Number(otherId);
      const otherNode = nodes.find(n => n.id === targetId);
      if (otherNode && targetId > node.id) {
        const reciprocalTrust = otherNode.trust[node.id] ?? trustLevel;
        connections.push({
          from: node.id,
          to: targetId,
          trustLevel: (trustLevel + reciprocalTrust) / 2,
          fromNode: node,
          toNode: otherNode
        });
      }
    });
  });

  return connections;
};

const updatePerformance = (nodes: TrustNode[]) => {
  nodes.forEach(node => {
    const trustLevels = Object.values(node.trust);
    if (trustLevels.length === 0) {
      node.performance = 0.3;
      return;
    }

    const avgTrust = trustLevels.reduce((sum, trust) => sum + trust, 0) / trustLevels.length;
    node.performance = 0.3 + avgTrust * 0.7;
  });
};

const degradeTrust = (
  params: SimulationParams,
  nodes: TrustNode[],
  antisocialNode: TrustNode,
  rng: RandomFn
) => {
  nodes.forEach(node => {
    if (node.id === antisocialNode.id) {
      return;
    }

    const antisocialTrust = node.trust[antisocialNode.id];
    if (antisocialTrust > 0.1) {
      const degradation = params.antisocialImpact * (0.5 + rng() * 0.5);
      node.trust[antisocialNode.id] = clamp(antisocialTrust - degradation, 0.05, 1);
    }

    if (rng() < 0.12) {
      const targetId = Math.floor(rng() * nodes.length);
      if (targetId !== node.id && targetId !== antisocialNode.id) {
        const currentTrust = node.trust[targetId];
        if (typeof currentTrust === 'number') {
          node.trust[targetId] = clamp(
            currentTrust - params.antisocialImpact * 0.9,
            0.1,
            1
          );
        }
      }
    }

    if (rng() < 0.08) {
      const randomTargetId = Math.floor(rng() * nodes.length);
      if (randomTargetId !== node.id && randomTargetId !== antisocialNode.id) {
        const currentTrust = node.trust[randomTargetId];
        if (typeof currentTrust === 'number') {
          const distortionImpact = params.antisocialImpact * (0.3 + rng() * 0.6);
          node.trust[randomTargetId] = clamp(currentTrust - distortionImpact, 0.1, 1);
        }
      }
    }

    if (rng() < 0.05) {
      const person1 = Math.floor(rng() * nodes.length);
      const person2 = Math.floor(rng() * nodes.length);

      if (
        person1 !== person2 &&
        person1 !== antisocialNode.id &&
        person2 !== antisocialNode.id
      ) {
        const chaosImpact = params.antisocialImpact * 0.4;

        const person1Trust = nodes[person1]?.trust[person2];
        if (typeof person1Trust === 'number') {
          nodes[person1].trust[person2] = clamp(person1Trust - chaosImpact, 0.1, 1);
        }

        const person2Trust = nodes[person2]?.trust[person1];
        if (typeof person2Trust === 'number') {
          nodes[person2].trust[person1] = clamp(person2Trust - chaosImpact, 0.1, 1);
        }
      }
    }
  });

  Object.keys(antisocialNode.trust).forEach(otherId => {
    if (rng() < 0.05) {
      const currentTrust = antisocialNode.trust[Number(otherId)];
      antisocialNode.trust[Number(otherId)] = clamp(
        currentTrust - params.antisocialImpact * 0.3,
        0.1,
        1
      );
    }
  });
};

const recoverTrust = (params: SimulationParams, nodes: TrustNode[], rng: RandomFn) => {
  nodes.forEach(node => {
    if (node.isAntisocial) {
      return;
    }

    Object.keys(node.trust).forEach(otherId => {
      const targetId = Number(otherId);
      const otherNode = nodes.find(n => n.id === targetId);
      if (otherNode && !otherNode.isAntisocial) {
        const trustValue = node.trust[targetId];
        if (trustValue < 0.85 && rng() < 0.2) {
          node.trust[targetId] = clamp(trustValue + params.trustRecovery * 2, 0, 0.9);
        }
      }
    });
  });
};

export const stepNetwork = (
  nodes: TrustNode[],
  params: SimulationParams,
  rng: RandomFn = Math.random
): TrustNode[] => {
  const nextNodes = nodes.map(node => ({
    ...node,
    trust: { ...node.trust }
  }));

  const antisocialNode = nextNodes.find(node => node.isAntisocial);
  if (antisocialNode) {
    degradeTrust(params, nextNodes, antisocialNode, rng);
  }

  recoverTrust(params, nextNodes, rng);
  updatePerformance(nextNodes);

  return nextNodes;
};

export const calculateStats = (
  nodes: TrustNode[],
  params: SimulationParams
): {
  stats: SimulationStats;
  connections: TrustConnection[];
} => {
  const totalTrust = nodes.reduce((sum, node) => {
    const trustLevels = Object.values(node.trust);
    if (trustLevels.length === 0) {
      return sum;
    }

    const avgNodeTrust = trustLevels.reduce((acc, level) => acc + level, 0) / trustLevels.length;
    return sum + avgNodeTrust;
  }, 0);

  const avgTrust = nodes.length > 0 ? totalTrust / nodes.length : 0;
  const connections = deriveConnections(nodes);
  const healthyConnections = connections.filter(
    connection => connection.trustLevel >= params.trustThreshold
  ).length;

  const stats: SimulationStats = {
    avgTrust,
    totalConnections: connections.length,
    healthyConnections,
    unhealthyConnections: connections.length - healthyConnections
  };

  return { stats, connections };
};

export const updateTrustHistory = (
  avgTrust: number,
  step: number,
  previousHistory: TrustHistoryEntry[]
): TrustHistoryEntry[] => {
  const nextHistory: TrustHistoryEntry[] = [
    ...previousHistory,
    { step, trustLevel: avgTrust * 100 }
  ];

  return nextHistory.length > MAX_HISTORY_LENGTH
    ? nextHistory.slice(-MAX_HISTORY_LENGTH)
    : nextHistory;
};
