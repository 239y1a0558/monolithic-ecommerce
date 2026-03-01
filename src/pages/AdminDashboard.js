import React from "react";

function AdminDashboard() {
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const orders = JSON.parse(localStorage.getItem("orders")) || [];

  return (
    <div>
      <h2>Admin Dashboard</h2>

      <h3>Registered Users</h3>
      {users.map((u, i) => (
        <div key={i}>{u.name} - {u.email}</div>
      ))}

      <h3>Orders</h3>
      {orders.map((o, i) => (
        <div key={i}>
          {o.user} - ₹{o.total}
        </div>
      ))}
    </div>
  );
}

export default AdminDashboard;