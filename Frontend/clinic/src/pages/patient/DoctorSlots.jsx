
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../api/axios";

export default function DoctorSlots() {
  const { id } = useParams();
  const [slots, setSlots] = useState([]);
  const [message, setMessage] = useState("");

  const loadSlots = () =>
    api
      .get(`/api/doctors/${id}/slots`)
      .then((res) => setSlots(res.data))
      .catch(() => setMessage("Could not load slots. Try logging in again."));

  useEffect(() => {
    loadSlots();
  }, [id]);

  const book = async (slotId) => {
    setMessage("");
    try {
      await api.post("/api/patient/appointments", { slotId });
      setMessage("Appointment booked");
    } catch (err) {
      setMessage(
        err.response?.status === 409
          ? "Sorry, that slot is no longer available"
          : "Booking failed"
      );
    }
    loadSlots();
  };

  return (
    <div className="min-h-screen w-full bg-[#eaf3f9] px-5 py-10 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">

        {/* Page Heading */}
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-cyan-700">
            Patient Dashboard
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-slate-800 sm:text-4xl">
            Available Slots
          </h2>
          <p className="mt-2 text-sm text-slate-500 sm:text-base">
            Choose a convenient time slot and book your doctor appointment.
          </p>
        </div>

        {/* Message */}
        {message && (
          <div className="mb-6 rounded-xl border border-cyan-200 bg-cyan-50 px-5 py-4 text-sm font-medium text-cyan-800">
            {message}
          </div>
        )}

        {/* Slots Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">

          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-slate-800">
                Appointment Time Slots
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Select an available time for your consultation.
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="4" width="18" height="17" rx="2" />
                <path d="M16 2v4M8 2v4M3 10h18" />
                <path d="M12 14v4M10 16h4" />
              </svg>
            </div>
          </div>

          {slots.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-5 py-14 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-cyan-100 text-cyan-700">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="27"
                  height="27"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <path d="M16 2v4M8 2v4M3 10h18" />
                </svg>
              </div>

              <h4 className="text-lg font-semibold text-slate-800">
                No free slots available
              </h4>
              <p className="mt-2 text-sm text-slate-500">
                Please check again later for available appointment times.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {slots.map((s) => (
                <div
                  key={s.id}
                  className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 transition hover:border-cyan-200 hover:shadow-md sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="23"
                        height="23"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 7v5l3 2" />
                      </svg>
                    </div>

                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Appointment Time
                      </p>
                      <p className="mt-1 text-base font-bold text-slate-800">
                        {new Date(s.startTime).toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center sm:justify-end">
                    <button
                      onClick={() => book(s.id)}
                      className="w-full rounded-lg bg-gradient-to-r from-cyan-600 to-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:from-cyan-700 hover:to-blue-700 sm:w-auto"
                    >
                      Book Appointment
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
