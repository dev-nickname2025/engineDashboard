import { useEffect, useState } from "react";
import { getData, updateData, deleteData } from "../api";

export default function EngineList({ reloadSignal }) {
  const [data, setData] = useState([]);

  useEffect(() => {
    load();
  }, [reloadSignal]);

  async function load() {
    setData(await getData());
  }

  const handleUpdate = async (id, field, value) => {
    const item = data.find(d => d.id === id);
    await updateData(id, { ...item, [field]: value });
    load();
  };

  const handleDelete = async (id) => {
    await deleteData(id);
    load();
  };

  return (
    <div>
      {data.map(d => (
        <div key={d.id}>
          <input defaultValue={d.temperature} onBlur={(e) => handleUpdate(d.id, "temperature", e.target.value)} />
          <input defaultValue={d.rpm} onBlur={(e) => handleUpdate(d.id, "rpm", e.target.value)} />
          <input defaultValue={d.fuel_level} onBlur={(e) => handleUpdate(d.id, "fuel_level", e.target.value)} />
          <input defaultValue={d.status} onBlur={(e) => handleUpdate(d.id, "status", e.target.value)} />
          <button onClick={() => handleDelete(d.id)}>🗑</button>
        </div>
      ))}
    </div>
  );
}