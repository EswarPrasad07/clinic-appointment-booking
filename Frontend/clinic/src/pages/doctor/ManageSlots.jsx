
import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function ManageSlots() {
  const [slots, setSlots] = useState([]);
  const [form, setForm] = useState({ startTime: "", endTime: "" });
  const [message, setMessage] = useState("");

  const deleteSlot = async (id) => {
  if (!window.confirm("Delete this slot?")) return;
  try {
    await api.delete(`/api/doctor/slots/${id}`);
    setMessage("Slot deleted");
  } catch (err) {
    setMessage(
      err.response?.status === 409
        ? "This slot is booked or has booking history"
        : "Could not delete slot"
    );
  }
  loadSlots();
};

  const loadSlots = () =>
    api
      .get("/api/doctor/slots")
      .then((res) => setSlots(res.data))
      .catch(() => setMessage("Could not load slots"));

  useEffect(() => {
    loadSlots();
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      await api.post("/api/doctor/slots", form);
      setMessage("Slot added");
      setForm({ startTime: "", endTime: "" });
      loadSlots();
    } catch (err) {
      const status = err.response?.status;

      if (status === 409) setMessage("This overlaps another slot");
      else if (status === 400)
        setMessage("Pick future times, with the end after the start");
      else if (status === 401)
        setMessage("Session expired. Log out and log in again.");
      else setMessage("Could not add slot");
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#eaf3f9] px-5 py-10 sm:px-8 lg:px-12">
      <div className="mx-auto w-full max-w-7xl">

        {/* Heading */}
        <div className="mb-9">
          <p className="mb-2 text-xs font-bold uppercase tracking-[2px] text-cyan-700">
            Doctor Dashboard
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            My Slots
          </h2>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            Manage your availability and create appointment slots for patients.
          </p>

          <div className="mt-5 h-1 w-16 rounded-full bg-gradient-to-r from-cyan-600 to-teal-400" />
        </div>

        {/* Add Slot Form */}
        <div className="mb-8 max-w-xl rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-slate-800">
              Add New Slot
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Select the start and end time for your availability.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="startTime"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Start Time
              </label>

              <input
                id="startTime"
                className="h-12 w-full rounded-lg border border-slate-200 bg-slate-50 px-4 text-sm text-slate-700 outline-none transition focus:border-cyan-600 focus:bg-white focus:ring-2 focus:ring-cyan-600/10"
                name="startTime"
                type="datetime-local"
                value={form.startTime}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label
                htmlFor="endTime"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                End Time
              </label>

              <input
                id="endTime"
                className="h-12 w-full rounded-lg border border-slate-200 bg-slate-50 px-4 text-sm text-slate-700 outline-none transition focus:border-cyan-600 focus:bg-white focus:ring-2 focus:ring-cyan-600/10"
                name="endTime"
                type="datetime-local"
                value={form.endTime}
                onChange={handleChange}
                required
              />
            </div>

            <button
              className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#087e9f] to-[#086a91] text-sm font-semibold text-white shadow-md shadow-cyan-800/15 transition hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0"
              type="submit"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
              Add Slot
            </button>
          </form>
        </div>

        {/* Message */}
        {message && (
          <div className="mb-6 flex items-center gap-3 rounded-xl border border-cyan-100 bg-white px-5 py-4 text-sm font-medium text-cyan-800 shadow-sm">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cyan-50 font-bold text-cyan-700">
              i
            </span>
            {message}
          </div>
        )}

        {/* Slots List */}
        <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-6 py-5 sm:px-8">
            <h3 className="text-lg font-bold text-slate-800">
              Available Slots
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              View your scheduled and booked time slots.
            </p>
          </div>

          {slots.length === 0 ? (
            <div className="px-6 py-14 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-700">
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <path d="M16 2v4M8 2v4M3 10h18" />
                </svg>
              </div>

              <h4 className="text-base font-semibold text-slate-800">
                No slots yet.
              </h4>

              <p className="mt-2 text-sm text-slate-500">
                Add your first availability slot using the form above.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {slots.map((s) => (
                <li
                  className="flex flex-col gap-3 px-6 py-5 transition hover:bg-slate-50 sm:flex-row sm:items-center sm:justify-between sm:px-8"
                  key={s.id}
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-50 text-cyan-700">
                      <svg
                        width="19"
                        height="19"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 7v5l3 2" />
                      </svg>
                    </div>

                    <div>
  <div className="flex flex-wrap items-center gap-3">
    <p className="text-sm font-semibold text-slate-800">
      {new Date(s.startTime).toLocaleString()} to{" "}
      {new Date(s.endTime).toLocaleTimeString()}
    </p>

    {!s.booked && (
      <button
        onClick={() => deleteSlot(s.id)}
        className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-50"
      >
        Delete
      </button>
    )}
  </div>

  <p className="mt-1 text-xs text-slate-400">
    Appointment time slot
  </p>
</div>
                  </div>

                 <span
  className={`rounded-full px-3 py-1 text-xs font-bold ${
    s.status === "FREE"
      ? "bg-emerald-50 text-emerald-700"
      : s.status === "BOOKED"
      ? "bg-amber-50 text-amber-700"
      : "bg-blue-50 text-blue-700"
  }`}
>
  {s.status}
</span>
                </li>
                
              ))}
            </ul>
          )}
        </div>

      </div>
    </div>
  );
}
