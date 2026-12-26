
import { useState } from "react";
import api from "../../api/axios";

const empty = { name: "", email: "", password: "", specialization: "", fee: "" };

export default function AddDoctor() {
  const [form, setForm] = useState(empty);
  const [message, setMessage] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      const res = await api.post("/api/admin/doctors", form);
      setMessage(`Added ${res.data.name}`);
      setForm(empty);
    } catch (err) {
      const status = err.response?.status;
      if (status === 409) setMessage("Email already registered");
      else if (status === 401) setMessage("Session expired. Log out and log in again.");
      else if (status === 403) setMessage("Only an admin can add doctors");
      else setMessage("Could not add doctor. Check the details.");
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#eaf3f9] px-5 py-10 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">

        {/* Page Heading */}
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-cyan-700">
            Admin Dashboard
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-slate-800 sm:text-4xl">
            Add Doctor
          </h2>
          <p className="mt-2 text-sm text-slate-500 sm:text-base">
            Register a new doctor and add their professional details.
          </p>
        </div>

        {/* Form Card */}
        <form
          className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9"
          onSubmit={handleSubmit}
          autoComplete="off"
        >
          <div className="mb-8 flex items-center gap-4 border-b border-slate-100 pb-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="25"
                height="25"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 5v14M5 12h14" />
                <circle cx="12" cy="12" r="9" />
              </svg>
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-800">
                Doctor Information
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Enter the details below to register a doctor.
              </p>
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Doctor Name
              </label>
              <input
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-cyan-600 focus:ring-4 focus:ring-cyan-100"
                name="name"
                placeholder="Enter doctor's full name"
                value={form.name}
                onChange={handleChange}
                required
                maxLength={100}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Email Address
              </label>
              <input
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-cyan-600 focus:ring-4 focus:ring-cyan-100"
                name="email"
                type="email"
                placeholder="Enter email address"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Temporary Password
              </label>
              <input
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-cyan-600 focus:ring-4 focus:ring-cyan-100"
                name="password"
                type="password"
                placeholder="Enter temporary password"
                value={form.password}
                onChange={handleChange}
                required
                minLength={8}
                maxLength={64}
                autoComplete="new-password"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Specialization
              </label>
              <input
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-cyan-600 focus:ring-4 focus:ring-cyan-100"
                name="specialization"
                placeholder="e.g. Cardiologist"
                value={form.specialization}
                onChange={handleChange}
                required
                maxLength={100}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Consultation Fee (₹)
              </label>
              <input
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-cyan-600 focus:ring-4 focus:ring-cyan-100"
                name="fee"
                type="number"
                min="1"
                max="999999"
                step="0.01"
                placeholder="Enter consultation fee"
                value={form.fee}
                onChange={handleChange}
                required
              />
            </div>

            <button
              className="w-full rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-cyan-600/20 transition hover:from-cyan-700 hover:to-blue-700 focus:outline-none focus:ring-4 focus:ring-cyan-200"
              type="submit"
            >
              Add Doctor
            </button>

            {message && (
              <div className="rounded-xl border border-cyan-200 bg-cyan-50 px-5 py-4 text-sm font-medium text-cyan-800">
                {message}
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
