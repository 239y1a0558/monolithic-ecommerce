import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "", email: "", password: "", phone: "", address: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users")) || [];
    users.push(form);
    localStorage.setItem("users", JSON.stringify(users));
    alert("Registered Successfully!");
    navigate("/");
  };

  return (
    <div className="form-container">
      <h2>Signup</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Name" required onChange={(e)=>setForm({...form,name:e.target.value})}/>
        <input placeholder="Email" required onChange={(e)=>setForm({...form,email:e.target.value})}/>
        <input type="password" placeholder="Password" required onChange={(e)=>setForm({...form,password:e.target.value})}/>
        <input placeholder="Phone" required onChange={(e)=>setForm({...form,phone:e.target.value})}/>
        <input placeholder="Address" required onChange={(e)=>setForm({...form,address:e.target.value})}/>
        <button type="submit">Signup</button>
      </form>
    </div>
  );
}

export default Signup;