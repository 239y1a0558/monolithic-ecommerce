import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login({ setUser }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const valid = users.find(u => u.email === email && u.password === password);

    if (valid) {
      setUser(valid);
      localStorage.setItem("currentUser", JSON.stringify(valid));
      navigate("/products");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="form-container">
      <h2>Login</h2>
      <input placeholder="Email" onChange={(e)=>setEmail(e.target.value)} />
      <input type="password" placeholder="Password" onChange={(e)=>setPassword(e.target.value)} />
      <button onClick={login}>Login</button>
      <p>New user? <Link to="/signup">Signup</Link></p>
    </div>
  );
}

export default Login;