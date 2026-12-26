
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
    <div className="flex min-h-[calc(100vh-76px)] w-full items-center justify-center bg-[#eaf3f9] px-5 py-10 sm:px-8">
      <form
        className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-7 shadow-xl shadow-slate-900/5 sm:p-10"
        onSubmit={handleSubmit}
      >
        {/* Logo */}
        <div className="mb-7 flex justify-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-600 to-blue-600 text-white shadow-lg shadow-cyan-600/20">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="30"
              height="30"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
          </div>
        </div>

        {/* Heading */}
        <div className="mb-8 text-center">
          <p className="mb-2 text-xs font-bold uppercase tracking-[2px] text-cyan-700">
            Healthcare Portal
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-slate-800">
            Create Account
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Register to get started with your healthcare journey.
          </p>
        </div>

        {/* Name */}
        <div className="mb-5">
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Full Name
          </label>
          <input
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-cyan-600 focus:ring-4 focus:ring-cyan-100"
            name="name"
            placeholder="Enter your full name"
            value={form.name}
            onChange={handleChange}
            required
            maxLength={100}
          />
        </div>

        {/* Email */}
        <div className="mb-5">
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Email Address
          </label>
          <input
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-cyan-600 focus:ring-4 focus:ring-cyan-100"
            name="email"
            type="email"
            placeholder="Enter your email address"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>

        {/* Password */}
        <div className="mb-6">
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Password
          </label>
          <input
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-cyan-600 focus:ring-4 focus:ring-cyan-100"
            name="password"
            type="password"
            placeholder="Enter password (8+ characters)"
            value={form.password}
            onChange={handleChange}
            required
            minLength={8}
            maxLength={64}
          />
          <p className="mt-2 text-xs text-slate-400">
            Password must contain at least 8 characters.
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
            {error}
          </div>
        )}

        {/* Submit */}
        <button
          className="w-full rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-cyan-600/20 transition hover:from-cyan-700 hover:to-blue-700 focus:outline-none focus:ring-4 focus:ring-cyan-200"
          type="submit"
        >
          Create Account
        </button>

        {/* Login Link */}
        <p className="mt-7 text-center text-sm text-slate-500">
          Already registered?{" "}
          <Link
            to="/login"
            className="font-bold text-cyan-700 no-underline transition hover:text-blue-700"
          >
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}
