import { useEffect, useState } from "react";
import API from "../services/api";
import MapView from "./MapView";

function OrdersList() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // GET ORDERS
  const fetchOrders = async () => {
    try {
      setLoading(true);
      const res = await API.get("/orders");
      setOrders(res.data.orders);
      setLoading(false);
    } catch (err) {
      console.log(err);
      setLoading(false);
    }
  };

  // FIRST LOAD
  useEffect(() => {
    fetchOrders();
  }, []);

  // REAL TIME AUTO REFRESH
  useEffect(() => {
    const interval = setInterval(() => {
      fetchOrders();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // UPDATE STATUS
  const updateStatus = async (id, status) => {
    try {
      await API.put(`/orders/${id}/status`, { status });
      fetchOrders();
    } catch (err) {
      console.log(err);
    }
  };

  // ASSIGN AGENT
  const assignAgent = async (id) => {
    const agent = prompt("Enter delivery agent name:");
    if (!agent) return;

    try {
      await API.put(`/orders/${id}/assign`, {
        assignedTo: agent,
      });
      fetchOrders();
    } catch (err) {
      console.log(err);
    }
  };

  // LOADING STATE
  if (loading) {
    return <h3>Loading orders... ⏳</h3>;
  }

  return (
    <div className="orders">
      <h2>📦 Live Orders Dashboard</h2>

      {/* EMPTY STATE */}
      {orders.length === 0 && <p>No orders found 🚫</p>}

      {orders.map((order) => (
        <div
          key={order._id}
          className="order-card"
          style={{
            border: "1px solid #ddd",
            padding: "15px",
            marginBottom: "15px",
            borderRadius: "10px",
            background: "#fff",
          }}
        >
          {/* CUSTOMER */}
          <h3>👤 {order.customerName}</h3>

          <p>📍 Pickup: {order.pickupLocation}</p>
          <p>📍 Delivery: {order.deliveryLocation}</p>

          {/* STATUS BADGE (🔥 IMPORTANT UI IMPROVEMENT) */}
          <p>
            <b>Status: </b>
            <span
              style={{
                padding: "5px 10px",
                borderRadius: "6px",
                color: "white",
                backgroundColor:
                  order.status === "Delivered"
                    ? "green"
                    : order.status === "In Transit"
                    ? "orange"
                    : order.status === "Picked"
                    ? "blue"
                    : "red",
              }}
            >
              {order.status}
            </span>
          </p>

          {/* AGENT */}
          <p>
            <b>Agent:</b> {order.assignedTo || "Not Assigned"}
          </p>

          {/* MAP */}
          <MapView
            pickup={{
              lat: 28.7041,
              lng: 77.1025,
            }}
            delivery={{
              lat: 28.5355,
              lng: 77.3910,
            }}
          />

          {/* ACTION BUTTONS */}
          <div style={{ marginTop: "10px" }}>
            <button onClick={() => updateStatus(order._id, "Picked")}>
              Picked
            </button>

            <button onClick={() => updateStatus(order._id, "In Transit")}>
              In Transit
            </button>

            <button onClick={() => updateStatus(order._id, "Delivered")}>
              Delivered
            </button>

            <button onClick={() => assignAgent(order._id)}>
              Assign Agent
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default OrdersList;