
import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [message, setMessage] = useState("");

  const load = () =>
    api
      .get("/api/doctor/appointments")
      .then((res) => setAppointments(res.data))
      .catch(() => setMessage("Could not load appointments"));

  useEffect(() => {
    load();
  }, []);

  const complete = async (id) => {
    setMessage("");
    try {
      await api.put(`/api/doctor/appointments/${id}/complete`);
      setMessage("Marked as completed");
    } catch (err) {
      setMessage(
        err.response?.status === 400
          ? "The visit has not started yet"
          : "Could not update"
      );
    }
    load();
  };

  return (
    <div className="min-h-screen w-full bg-[#eaf3f9] px-5 py-10 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">

        {/* Page Heading */}
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-cyan-700">
            Doctor Dashboard
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-slate-800 sm:text-4xl">
            My Appointments
          </h2>
          <p className="mt-2 text-sm text-slate-500 sm:text-base">
            View your patient appointments and update their consultation status.
          </p>
        </div>

        {/* Message */}
        {message && (
          <div className="mb-6 rounded-xl border border-cyan-200 bg-cyan-50 px-5 py-4 text-sm font-medium text-cyan-800">
            {message}
          </div>
        )}

        {/* Appointment List */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">

          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-slate-800">
                Patient Appointments
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Your scheduled consultations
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
                <path d="m9 16 2 2 4-4" />
              </svg>
            </div>
          </div>

          {appointments.length === 0 ? (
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
                No appointments yet
              </h4>
              <p className="mt-2 text-sm text-slate-500">
                Your patient appointments will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {appointments.map((a) => (
                <div
                  key={a.id}
                  className="flex flex-col gap-5 rounded-xl border border-slate-200 bg-white p-5 transition hover:border-cyan-200 hover:shadow-md sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-4">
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
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                    </div>

                    <div>
                      <h4 className="text-lg font-bold text-slate-800">
                        {a.patientName}
                      </h4>
                      <p className="mt-2 text-sm text-slate-500">
                        <span className="font-medium text-slate-700">
                          Appointment:
                        </span>{" "}
                        {new Date(a.startTime).toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 sm:justify-end">
                    <span
                      className={`rounded-full px-4 py-2 text-xs font-bold ${
                        a.status === "BOOKED"
                          ? "bg-emerald-50 text-emerald-700"
                          : a.status === "COMPLETED"
                          ? "bg-blue-50 text-blue-700"
                          : a.status === "CANCELLED"
                          ? "bg-red-50 text-red-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {a.status}
                    </span>

                    {a.status === "BOOKED" && (
                      <button
                        onClick={() => complete(a.id)}
                        className="rounded-lg bg-gradient-to-r from-cyan-600 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:from-cyan-700 hover:to-blue-700"
                      >
                        Mark Completed
                      </button>
                    )}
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
