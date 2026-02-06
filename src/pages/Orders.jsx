import { useState, useEffect } from "react";
import axios from "axios";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setError("You must be logged in");
        return;
      }

      try {
        const res = await axios.get("http://localhost:5000/cargo/orders", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setOrders(res.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to fetch orders");
      }
    };

    fetchOrders();
  }, []);

  return (
    <div className="ml-64 min-h-screen dashboard-bg p-10">
      <h1 className="text-3xl font-bold text-white mb-8">📦 My Cargo Requests</h1>

      {error && <p className="text-red-400">{error}</p>}

      <div className="overflow-x-auto">
        <table className="min-w-full bg-black bg-opacity-70 rounded-2xl text-white">
          <thead>
            <tr className="border-b border-gray-600">
              <th className="p-4 text-left">#</th>
              <th className="p-4 text-left">Pickup Address</th>
              <th className="p-4 text-left">Delivery Address</th>
              <th className="p-4 text-left">Description</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-left">Created At</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order, index) => (
              <tr key={order.id} className="border-b border-gray-700">
                <td className="p-4">{index + 1}</td>
                <td className="p-4">{order.pickup_address}</td>
                <td className="p-4">{order.delivery_address}</td>
                <td className="p-4">{order.description}</td>
                <td className="p-4">{order.status}</td>
                <td className="p-4">{new Date(order.created_at).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Orders;
