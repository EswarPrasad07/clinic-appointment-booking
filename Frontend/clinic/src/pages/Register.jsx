import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await api.post("/api/auth/register", form);
      login(res.data);
      navigate("/");
    } catch (err) {
      setError(err.response?.status === 409 ? "Email already registered" : "Registration failed. Check your details.");
    }
  };

  return (
    <form className="card card-body shadow-sm mx-auto" style={{ maxWidth: 420 }} onSubmit={handleSubmit}>
      <h2>Register</h2>
      <input className="form-control mb-3" name="name" placeholder="Name" value={form.name} onChange={handleChange} required maxLength={100} />
      <input className="form-control mb-3" name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
      <input className="form-control mb-3" name="password" type="password" placeholder="Password (8+ characters)" value={form.password} onChange={handleChange} required minLength={8} maxLength={64} />
      {error && <div className="alert alert-danger">{error}</div>}
      <button className="btn btn-primary" type="submit">Create account</button>
      <p className="mt-3 mb-0">Already registered? <Link to="/login">Login</Link></p>
    </form>
  );
}