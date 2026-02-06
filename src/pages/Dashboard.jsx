import { useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const [cargo, setCargo] = useState({
    pickup_address: "",
    delivery_address: "",
    description: "",
  });

  const token = localStorage.getItem("token");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5000/cargo/request",
        cargo,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert(res.data);
      setCargo({ pickup_address: "", delivery_address: "", description: "" });
    } catch (err) {
      console.error(err);
      alert(err.response?.data || "Request failed");
    }
  };

  return (
    <div className="min-h-screen p-10 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white">
      <h1 className="text-3xl font-bold mb-6">🚚 Cargo Dashboard</h1>

      <div className="bg-gray-800 p-6 rounded-xl shadow-xl w-96">
        <h2 className="text-xl font-bold mb-4">Request Cargo</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Pickup Address"
            className="w-full p-2 mb-2 rounded text-black"
            value={cargo.pickup_address}
            onChange={(e) => setCargo({ ...cargo, pickup_address: e.target.value })}
          />
          <input
            type="text"
            placeholder="Delivery Address"
            className="w-full p-2 mb-2 rounded text-black"
            value={cargo.delivery_address}
            onChange={(e) => setCargo({ ...cargo, delivery_address: e.target.value })}
          />
          <input
            type="text"
            placeholder="Description"
            className="w-full p-2 mb-4 rounded text-black"
            value={cargo.description}
            onChange={(e) => setCargo({ ...cargo, description: e.target.value })}
          />
          <button className="bg-yellow-500 px-4 py-2 rounded hover:bg-yellow-400 w-full">
            Submit Request
          </button>
        </form>
      </div>
    </div>
  );
}
