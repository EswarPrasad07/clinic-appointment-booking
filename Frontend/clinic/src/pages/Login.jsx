
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await api.post("/api/auth/login", form);
      login(res.data);
      navigate("/");
    } catch (err) {
      setError(
        err.response?.status === 401
          ? "Wrong email or password"
          : "Login failed. Try again."
      );
    }
  };

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#eaf3f9] p-4">

      {/* Background */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-cyan-100/60 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-blue-100/60 blur-3xl" />

      {/* Login Card */}
      <div className="relative z-10 grid w-full max-w-[900px] overflow-hidden rounded-2xl border border-white bg-white shadow-xl md:grid-cols-2">

        {/* LEFT PANEL */}
        <div className="relative hidden min-h-[500px] flex-col justify-between overflow-hidden bg-gradient-to-br from-[#073b63] via-[#075985] to-[#0891a7] p-8 text-white md:flex">

          {/* Decorations */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-white/5" />

          {/* Logo */}
          {/* <div className="relative z-10 flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#087e9f]">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
            </div>

            <div>
              <h2 className="text-xl font-bold leading-tight">Clinic</h2>
              <p className="mt-0.5 text-[9px] tracking-[2px] text-cyan-100">
                HEALTHCARE PORTAL
              </p>
            </div>
          </div> */}

          {/* Content */}
          <div className="relative z-10 max-w-sm">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-medium tracking-wider text-cyan-100">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
              YOUR HEALTH, OUR PRIORITY
            </span>

            <h1 className="mt-15 text-3xl font-bold leading-tight">
              Better care.
              <br />
              Better health.
              <br />
              <span className="text-cyan-200">Better you.</span>
            </h1>


            {/* Info Card */}
            <div className="mt-20 flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 p-3.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/15">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>

              <div>
                <p className="text-xs font-semibold">Your care, connected</p>
                <p className="mt-1 text-[11px] text-blue-100">
                  Simple and secure healthcare access.
                </p>
              </div>
            </div>
          </div>

         
        </div>

        {/* RIGHT PANEL */}
        <div className="flex min-h-[500px] items-center justify-center px-6 py-10 sm:px-10">

          <div className="w-full max-w-[340px]">

            {/* Mobile Logo */}
            <div className="mb-7 flex items-center gap-2.5 md:hidden">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-700 text-lg font-bold text-white">
                +
              </div>
              <h2 className="text-lg font-bold text-slate-800">Clinic</h2>
            </div>

            {/* Heading */}
            <div className="mb-7">
              <span className="text-[10px] font-bold uppercase tracking-[2px] text-cyan-700">
                Login Portal
              </span>

              <h1 className="mt-2.5 text-[28px] font-bold leading-tight tracking-tight text-slate-900">
                Welcome back!
              </h1>

              
            </div>

            <form onSubmit={handleSubmit}>

              {/* Email */}
              <div className="mb-5">
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-xs font-semibold text-slate-700"
                >
                  Email Address
                </label>

                <div className="flex h-11 items-center gap-2.5 rounded-lg border border-slate-200 bg-slate-50 px-3 transition focus-within:border-cyan-600 focus-within:bg-white focus-within:ring-2 focus-within:ring-cyan-600/10">

                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="shrink-0 text-slate-400"
                    aria-hidden="true"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>

                  <input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="Enter your email address"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="h-full min-w-0 flex-1 bg-transparent text-[13px] text-slate-800 outline-none placeholder:text-slate-400"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="mb-5">
                <label
                  htmlFor="password"
                  className="mb-1.5 block text-xs font-semibold text-slate-700"
                >
                  Password
                </label>

                <div className="flex h-11 items-center gap-2.5 rounded-lg border border-slate-200 bg-slate-50 px-3 transition focus-within:border-cyan-600 focus-within:bg-white focus-within:ring-2 focus-within:ring-cyan-600/10">

                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="shrink-0 text-slate-400"
                    aria-hidden="true"
                  >
                    <rect x="4" y="10" width="16" height="11" rx="2" />
                    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                  </svg>

                  <input
                    id="password"
                    type="password"
                    name="password"
                    placeholder="Enter your password"
                    value={form.password}
                    onChange={handleChange}
                    required
                    className="h-full min-w-0 flex-1 bg-transparent text-[13px] text-slate-800 outline-none placeholder:text-slate-400"
                  />
                </div>
              </div>

              {/* Error */}
              {error && (
                <div className="mb-4 flex items-center gap-2 rounded-lg border border-red-100 bg-red-50 px-3 py-2.5 text-xs text-red-600">
                  <span className="font-bold">!</span>
                  {error}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                className="mt-1 flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#087e9f] to-[#086a91] text-[13px] font-semibold text-white shadow-md shadow-cyan-800/15 transition hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0"
              >
                Sign In

                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>

              {/* Register */}
              <p className="mt-6 text-center text-xs text-slate-500">
                Don't have an account?{" "}
                <Link
                  to="/register"
                  className="font-bold text-cyan-700 hover:text-cyan-900"
                >
                  Create an account
                </Link>
              </p>
            </form>

            {/* Footer */}
            <div className="mt-7 border-t border-slate-100 pt-4 text-center">
              <p className="text-[10px] text-slate-400">
                Secure access to your healthcare account
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
