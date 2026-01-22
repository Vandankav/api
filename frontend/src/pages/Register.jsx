import { useState } from "react";
import api from "../api/axios";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [type, setType] = useState("free");

  const register = async () => {
    try {
      await api.post("/auth/register", {
        name,
        email,
        password,
        type,
      });

      alert("Registration successful. Please login.");
      window.location.href = "/";
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>Register</h2>

      <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
      <br />
      <br />

      <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <br />
      <br />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <br />
      <br />

      {/* Account Type */}
      <label>
        Account Type:
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          style={{ marginLeft: 10 }}
        >
          <option value="free">Free</option>
          <option value="premium">Premium</option>
        </select>
      </label>

      <br />
      <br />

      <button onClick={register}>Register</button>
    </div>
  );
}
