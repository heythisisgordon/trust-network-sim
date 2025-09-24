import { SimulationHeader } from './components/SimulationHeader';
import { SimulationControls } from './components/SimulationControls';
import { TrustCanvas } from './components/TrustCanvas';
import { Legend } from './components/Legend';
import { StatsGrid } from './components/StatsGrid';
import { TrustHistoryChart } from './components/TrustHistoryChart';
import { InsightsPanel } from './components/InsightsPanel';
import { useTrustNetworkSimulation } from './hooks/useTrustNetworkSimulation';

const TrustNetworkSimulation = () => {
  const {
    params,
    setParams,
    isRunning,
    toggleRunning,
    resetSimulation,
    step,
    nodes,
    stats,
    trustHistory,
    connections,
    trustThreshold
  } = useTrustNetworkSimulation();

  return (
    <div className="w-full max-w-5xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <SimulationHeader />

      <SimulationControls
        isRunning={isRunning}
        onToggleRunning={toggleRunning}
        onReset={resetSimulation}
        step={step}
        params={params}
        onParamsChange={setParams}
      />

      <TrustCanvas nodes={nodes} connections={connections} trustThreshold={trustThreshold} />

      <Legend />

      <StatsGrid stats={stats} />

      <TrustHistoryChart data={trustHistory} />

      <InsightsPanel trustThresholdPercentage={Math.round(trustThreshold * 100)} />
    </div>
  );
};

export default TrustNetworkSimulation;
