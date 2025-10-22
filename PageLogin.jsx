import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function PageLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    fetch("http://localhost:3000/users")
      .then((res) => res.json())
      .then((data) => {
        const user = data.find(
          (u) => u.email === email && u.password === password
        );

        if (user) {
          alert("Login Successful! ✨");
          navigate("/home");
        } else {
          setError("Invalid email or password ❌");
        }
      })
      .catch(() => setError("Server error — make sure JSON Server is running!"));
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card p-4 shadow" style={{ width: "400px" }}>
        <h3 className="text-center mb-4 fw-bold">RoyalBlend Login 💎</h3>
        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label>Email</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label>Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && <p className="text-danger text-center">{error}</p>}

          <button type="submit" className="btn btn-dark w-100 mt-2">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default PageLogin;
