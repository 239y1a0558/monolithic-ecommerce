import React, { useState } from "react";
import productsData from "../data/products";
import ProductCard from "../components/ProductCard";
import Navbar from "../components/Navbar";

function Products({ user, setUser }) {
  const [category, setCategory] = useState("All");

  const addToCart = (product) => {
    const cartKey = `cart_${user.email}`;
    const cart = JSON.parse(localStorage.getItem(cartKey)) || [];
    const existing = cart.find(item => item.id === product.id);

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem(cartKey, JSON.stringify(cart));
    alert("Added to cart");
  };

  const filtered = category === "All"
    ? productsData
    : productsData.filter(p => p.category === category);

  return (
    <>
      <Navbar user={user} setUser={setUser} />

      <div className="categories">
        <button onClick={()=>setCategory("All")}>All</button>
        <button onClick={()=>setCategory("Mobiles")}>Mobiles</button>
        <button onClick={()=>setCategory("Electronics")}>Electronics</button>
        <button onClick={()=>setCategory("Fashion")}>Fashion</button>
        <button onClick={()=>setCategory("Sports")}>Sports</button>
        <button onClick={()=>setCategory("Home Appliances")}>Home Appliances</button>
      </div>

      <div className="product-grid">
        {filtered.map(product => (
          <ProductCard key={product.id} product={product} addToCart={addToCart}/>
        ))}
      </div>
    </>
  );
}

export default Products;