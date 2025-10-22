import { useState } from "react";
import EngineForm from "./components/EngineForm";
import EngineList from "./components/EngineList";
import EngineChart from "./components/EngineChart";

export default function App() {
  const [reload, setReload] = useState(0);

  return (
    <div style={{ padding: '20px' }}>
      <h1>🚗 Engine Monitoring Dashboard</h1>
      <EngineForm onAdded={() => setReload(reload + 1)} />
      <hr />
      <EngineList reloadSignal={reload} />
      <hr />
      <EngineChart />
    </div>
  );
}