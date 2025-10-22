import { Line } from "react-chartjs-2";
import { useEffect, useState } from "react";
import { getData } from "../api";
import { Chart, registerables } from "chart.js";

Chart.register(...registerables);

export default function EngineChart() {
  const [data, setData] = useState([]);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    setData(await getData());
  }

  return (
    <div>
      <h2>Engine Temperature & RPM</h2>
      <Line
        data={{
          labels: data.map(d => `ID ${d.id}`),
          datasets: [
            {
              label: "Temperature",
              data: data.map(d => d.temperature),
              borderColor: "red"
            },
            {
              label: "RPM",
              data: data.map(d => d.rpm),
              borderColor: "blue"
            }
          ]
        }}
      />
    </div>
  );
}