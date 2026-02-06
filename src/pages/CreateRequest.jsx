import { useState } from "react";
import { requestCargo } from "../api";

export default function CreateRequest() {
  const [form, setForm] = useState({ pickup_address: "", delivery_address: "", description: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await requestCargo(form);
      alert("Cargo requested successfully!");
      setForm({ pickup_address: "", delivery_address: "", description: "" });
    } catch (err) {
      console.error(err);
      alert("Request failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-10 rounded-xl shadow-lg w-96">
        <h1 className="text-2xl font-bold mb-6">Create Cargo Request</h1>
        <input
          type="text"
          placeholder="Pickup Address"
          className="border p-2 w-full mb-4 rounded"
          value={form.pickup_address}
          onChange={(e) => setForm({ ...form, pickup_address: e.target.value })}
        />
        <input
          type="text"
          placeholder="Delivery Address"
          className="border p-2 w-full mb-4 rounded"
          value={form.delivery_address}
          onChange={(e) => setForm({ ...form, delivery_address: e.target.value })}
        />
        <textarea
          placeholder="Description"
          className="border p-2 w-full mb-4 rounded"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-400">
          Submit Request
        </button>
      </form>
    </div>
  );
}
