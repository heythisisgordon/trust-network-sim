import { useRef } from 'react';
import type { TrustConnection, TrustNode } from '../types';
import { useTrustCanvas } from '../hooks/useTrustCanvas';

interface TrustCanvasProps {
  nodes: TrustNode[];
  connections: TrustConnection[];
  trustThreshold: number;
}

export const TrustCanvas = ({ nodes, connections, trustThreshold }: TrustCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  useTrustCanvas(canvasRef, nodes, connections, trustThreshold);

  return (
    <div className="border border-gray-300 rounded-lg mb-4 bg-gray-50">
      <canvas ref={canvasRef} width={600} height={400} className="block mx-auto" />
    </div>
  );
};
