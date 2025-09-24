import { useEffect } from 'react';
import type { TrustConnection, TrustNode } from '../types';

export const useTrustCanvas = (
  canvasRef: React.RefObject<HTMLCanvasElement>,
  nodes: TrustNode[],
  connections: TrustConnection[],
  trustThreshold: number
) => {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const context = canvas.getContext('2d');
    if (!context) {
      return;
    }

    context.clearRect(0, 0, canvas.width, canvas.height);

    connections.forEach(connection => {
      const { fromNode, toNode, trustLevel } = connection;

      context.beginPath();
      context.moveTo(fromNode.x, fromNode.y);
      context.lineTo(toNode.x, toNode.y);

      const isBroken = trustLevel < trustThreshold;
      const opacity = Math.max(0.3, Math.min(1, trustLevel));
      const width = Math.max(1, trustLevel * 4);
      context.strokeStyle = isBroken
        ? `rgba(220, 38, 38, ${opacity})`
        : `rgba(34, 197, 94, ${opacity})`;
      context.lineWidth = width;
      context.stroke();

      const midX = (fromNode.x + toNode.x) / 2;
      const midY = (fromNode.y + toNode.y) / 2;

      context.fillStyle = isBroken ? '#dc2626' : '#059669';
      context.font = '10px Arial';
      context.textAlign = 'center';
      context.fillText(`${Math.round(trustLevel * 100)}%`, midX, midY - 2);
    });

    nodes.forEach(node => {
      context.beginPath();
      context.arc(node.x, node.y, 15, 0, 2 * Math.PI);

      if (node.isAntisocial) {
        context.fillStyle = '#dc2626';
      } else {
        const performance = Math.max(0, Math.min(1, node.performance));
        const green = Math.floor(180 * performance);
        const red = Math.floor(180 * (1 - performance));
        context.fillStyle = `rgb(${red}, ${green}, 50)`;
      }

      context.fill();
      context.strokeStyle = '#374151';
      context.lineWidth = 2;
      context.stroke();

      context.fillStyle = 'white';
      context.font = 'bold 12px Arial';
      context.textAlign = 'center';
      context.fillText(node.id.toString(), node.x, node.y + 4);
    });
  }, [canvasRef, nodes, connections, trustThreshold]);
};
