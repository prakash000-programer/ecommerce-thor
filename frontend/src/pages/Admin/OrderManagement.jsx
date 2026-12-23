import { useState } from "react";
import { SAMPLE_ORDERS } from "../../data/catalog.js";

const STATUS_OPTIONS = ["Pending", "Processing", "Shipped", "Delivered"];

function getStatusClass(status) {
  if (status === "Delivered") return "status-delivered";
  if (status === "Shipped" || status === "Processing") return "status-processing";
  return "status-pending";
}

export default function OrderManagement() {
  const [orders, setOrders] = useState(SAMPLE_ORDERS);

  function updateStatus(orderId, nextStatus) {
    setOrders((current) =>
      current.map((order) => (order.id === orderId ? { ...order, status: nextStatus } : order)),
    );
  }

  return (
    <div className="card">
      <h3>Recent Orders ({orders.length})</h3>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Date</th>
              <th>Items</th>
              <th>Total</th>
              <th>Status</th>
              <th>Update</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td><strong>{order.id}</strong></td>
                <td>{order.customer}</td>
                <td>{order.date}</td>
                <td>{order.items}</td>
                <td>${order.total.toFixed(2)}</td>
                <td>
                  <span className={`status-pill ${getStatusClass(order.status)}`}>
                    {order.status}
                  </span>
                </td>
                <td>
                  <select
                    className="select"
                    aria-label={`Update status for ${order.id}`}
                    value={order.status}
                    onChange={(event) => updateStatus(order.id, event.target.value)}
                  >
                    {STATUS_OPTIONS.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
