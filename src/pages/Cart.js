import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";

function Cart({ user }) {
  const cartKey = `cart_${user.email}`;
  const [cart, setCart] = useState([]);

  useEffect(() => {
    setCart(JSON.parse(localStorage.getItem(cartKey)) || []);
  }, []);

  const updateQuantity = (id, change) => {
    const updated = cart.map(item =>
      item.id === id ? { ...item, quantity: item.quantity + change } : item
    ).filter(item => item.quantity > 0);

    setCart(updated);
    localStorage.setItem(cartKey, JSON.stringify(updated));
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const placeOrder = () => {
    const orders = JSON.parse(localStorage.getItem("orders")) || [];

    const newOrder = {
      user: user.name,
      email: user.email,
      products: cart,
      total
    };

    orders.push(newOrder);
    localStorage.setItem("orders", JSON.stringify(orders));
    localStorage.removeItem(cartKey);
    setCart([]);
    alert("Order placed successfully!");
  };

  return (
    <>
      <Navbar user={user} setUser={()=>{}} />
      <h2>Cart</h2>
      {cart.map(item => (
        <div key={item.id}>
          {item.name} - ₹{item.price} x {item.quantity}
          <button onClick={()=>updateQuantity(item.id,1)}>+</button>
          <button onClick={()=>updateQuantity(item.id,-1)}>-</button>
        </div>
      ))}
      <h3>Total: ₹{total}</h3>
      {cart.length > 0 && <button onClick={placeOrder}>Place Order</button>}
    </>
  );
}

export default Cart;