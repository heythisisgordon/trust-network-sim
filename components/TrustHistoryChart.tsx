import { ResponsiveContainer, LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';
import type { TrustHistoryEntry } from '../types';

interface TrustHistoryChartProps {
  data: TrustHistoryEntry[];
}

export const TrustHistoryChart = ({ data }: TrustHistoryChartProps) => (
  <div className="mb-6 bg-gray-50 p-4 rounded-lg">
    <h3 className="text-lg font-semibold text-gray-800 mb-3 text-center">Trust Level Over Time</h3>
    <div style={{ width: '100%', height: '300px' }}>
      <ResponsiveContainer>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="step" label={{ value: 'Simulation Step', position: 'insideBottom', offset: -10 }} />
          <YAxis domain={[0, 100]} label={{ value: 'Trust Level (%)', angle: -90, position: 'insideLeft' }} />
          <Tooltip
            formatter={(value: number) => [`${value.toFixed(1)}%`, 'Trust Level']}
            labelFormatter={(label: number) => `Step: ${label}`}
          />
          <Line type="monotone" dataKey="trustLevel" stroke="#2563eb" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  </div>
);
