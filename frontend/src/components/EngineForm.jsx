import { useState } from "react";
import { addData } from "../api";

export default function EngineForm({ onAdded }) {
  const [form, setForm] = useState({
    temperature: "",
    rpm: "",
    fuel_level: "",
    status: ""
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addData(form);
    setForm({ temperature: "", rpm: "", fuel_level: "", status: "" });
    onAdded();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <input name="temperature" placeholder="Temperature" value={form.temperature} onChange={handleChange} />
      <input name="rpm" placeholder="RPM" value={form.rpm} onChange={handleChange} />
      <input name="fuel_level" placeholder="Fuel Level" value={form.fuel_level} onChange={handleChange} />
      <input name="status" placeholder="Status" value={form.status} onChange={handleChange} />
      <button type="submit">Add</button>
    </form>
  );
}