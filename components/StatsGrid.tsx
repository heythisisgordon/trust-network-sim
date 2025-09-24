import type { SimulationStats } from '../types';

interface StatsGridProps {
  stats: SimulationStats;
}

export const StatsGrid = ({ stats }: StatsGridProps) => (
  <div className="flex justify-center mb-6">
    <div className="grid grid-cols-4 gap-6">
      <div className="bg-blue-50 p-6 rounded-lg text-center">
        <div className="text-2xl font-semibold text-blue-800">
          {(stats.avgTrust * 100).toFixed(1)}%
        </div>
        <div className="text-sm text-blue-600">Average Trust Level</div>
      </div>

      <div className="bg-gray-50 p-6 rounded-lg text-center">
        <div className="text-2xl font-semibold text-gray-800">{stats.totalConnections}</div>
        <div className="text-sm text-gray-600">Total Connections</div>
      </div>

      <div className="bg-green-50 p-6 rounded-lg text-center">
        <div className="text-2xl font-semibold text-green-800">{stats.healthyConnections}</div>
        <div className="text-sm text-green-600">Healthy Connections</div>
      </div>

      <div className="bg-red-50 p-6 rounded-lg text-center">
        <div className="text-2xl font-semibold text-red-800">{stats.unhealthyConnections}</div>
        <div className="text-sm text-red-600">Unhealthy Connections</div>
      </div>
    </div>
  </div>
);
