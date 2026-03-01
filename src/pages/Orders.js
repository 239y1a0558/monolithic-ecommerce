import React from "react";
import Navbar from "../components/Navbar";

function Orders({ user }) {
  const orders = JSON.parse(localStorage.getItem("orders")) || [];
  const userOrders = orders.filter(o => o.email === user.email);

  return (
    <>
      <Navbar user={user} setUser={()=>{}} />
      <h2>Your Orders</h2>
      {userOrders.map((order, index) => (
        <div key={index}>
          <h4>Total: ₹{order.total}</h4>
          {order.products.map(p => (
            <div key={p.id}>{p.name} x {p.quantity}</div>
          ))}
        </div>
      ))}
    </>
  );
}

export default Orders;