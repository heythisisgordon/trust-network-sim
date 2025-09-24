interface InsightsPanelProps {
  trustThresholdPercentage: number;
}

export const InsightsPanel = ({ trustThresholdPercentage }: InsightsPanelProps) => (
  <div className="mt-6 p-4 bg-yellow-50 rounded-lg border-l-4 border-yellow-400">
    <h3 className="font-semibold text-yellow-800 mb-2">Key Observations</h3>
    <ul className="text-sm text-yellow-700 space-y-1">
      <li>• Everyone starts with perfect 100% trust in each other</li>
      <li>• Trust percentages are displayed on each connection</li>
      <li>• Red connections indicate broken trust (&lt;{trustThresholdPercentage}%)</li>
      <li>• The antisocial person damages relationships through targeted manipulation AND random lies</li>
      <li>• Arbitrary truth-distortion creates unpredictable cascading effects</li>
      <li>• Recovery is much slower than the initial damage</li>
    </ul>
  </div>
);
