import { Play, Pause, RotateCcw, Settings } from 'lucide-react';
import type { SimulationParams } from '../types';

interface SimulationControlsProps {
  isRunning: boolean;
  onToggleRunning: () => void;
  onReset: () => void;
  step: number;
  params: SimulationParams;
  onParamsChange: (updates: Partial<SimulationParams>) => void;
}

export const SimulationControls = ({
  isRunning,
  onToggleRunning,
  onReset,
  step,
  params,
  onParamsChange
}: SimulationControlsProps) => (
  <div className="bg-gray-50 p-4 rounded-lg mb-4">
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-4">
        <button
          onClick={onToggleRunning}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium ${
            isRunning ? 'bg-red-500 text-white hover:bg-red-600' : 'bg-green-500 text-white hover:bg-green-600'
          }`}
          type="button"
        >
          {isRunning ? <Pause size={16} /> : <Play size={16} />}
          {isRunning ? 'Pause' : 'Start'}
        </button>

        <button
          onClick={onReset}
          className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-medium"
          type="button"
        >
          <RotateCcw size={16} />
          Reset
        </button>

        <div className="text-gray-600">Step: {step}</div>
      </div>

      <h3 className="font-semibold text-gray-800 flex items-center gap-2">
        <Settings size={16} />
        Simulation Parameters
      </h3>
    </div>

    <div className="grid grid-cols-3 gap-4">
      <div>
        <label className="block text-sm text-gray-600 mb-1" htmlFor="nodeCount">
          Network Size
        </label>
        <input
          id="nodeCount"
          type="range"
          min="8"
          max="20"
          value={params.nodeCount}
          onChange={event => onParamsChange({ nodeCount: Number(event.target.value) })}
          className="w-full"
        />
        <span className="text-xs text-gray-500">{params.nodeCount} nodes</span>
      </div>

      <div>
        <label className="block text-sm text-gray-600 mb-1" htmlFor="antisocialImpact">
          Antisocial Impact
        </label>
        <input
          id="antisocialImpact"
          type="range"
          min="0.02"
          max="0.15"
          step="0.01"
          value={params.antisocialImpact}
          onChange={event => onParamsChange({ antisocialImpact: Number(event.target.value) })}
          className="w-full"
        />
        <span className="text-xs text-gray-500">{(params.antisocialImpact * 100).toFixed(0)}%</span>
      </div>

      <div>
        <label className="block text-sm text-gray-600 mb-1" htmlFor="trustThreshold">
          Trust Threshold
        </label>
        <input
          id="trustThreshold"
          type="range"
          min="0.3"
          max="0.7"
          step="0.05"
          value={params.trustThreshold}
          onChange={event => onParamsChange({ trustThreshold: Number(event.target.value) })}
          className="w-full"
        />
        <span className="text-xs text-gray-500">{Math.round(params.trustThreshold * 100)}%</span>
      </div>
    </div>
  </div>
);
