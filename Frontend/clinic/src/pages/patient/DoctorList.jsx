
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";

export default function DoctorList() {
  const [doctors, setDoctors] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/api/doctors")
      .then((res) => setDoctors(res.data))
      .catch(() => setError("Could not load doctors. Is the backend running?"));
  }, []);

  if (error) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-[#eaf3f9] px-4">
        <div className="w-full max-w-md rounded-2xl border border-red-100 bg-white p-8 text-center shadow-lg">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-xl font-bold text-red-500">
            !
          </div>
          <p className="text-sm font-medium text-red-600">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-[#eaf3f9] px-5 py-12 sm:px-8 lg:px-12">
      <div className="mx-auto w-full max-w-7xl">

        {/* Page Heading */}
        <div className="mb-10">
          <p className="mb-2 text-xs font-bold uppercase tracking-[2px] text-cyan-700">
            Healthcare Portal
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Our Doctors
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500">
            Find the right healthcare professional for your needs and explore
            available appointment slots.
          </p>

          <div className="mt-5 h-1 w-16 rounded-full bg-gradient-to-r from-cyan-600 to-teal-400" />
        </div>

        {/* Doctor Cards */}
        {doctors.length === 0 && (
          <div className="rounded-2xl border border-slate-100 bg-white px-6 py-16 text-center shadow-sm">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-50 text-2xl text-cyan-700">
              +
            </div>

            <h3 className="text-lg font-semibold text-slate-800">
              No doctors yet.
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Please check back later.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {doctors.map((d) => (
            <div
              key={d.id}
              className="group flex h-full flex-col rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-cyan-100 hover:shadow-xl"
            >
              {/* Doctor Icon */}
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-50 to-blue-100 text-2xl text-cyan-700">
                <svg
                  width="27"
                  height="27"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>

              {/* Doctor Details */}
              <h3 className="text-xl font-bold text-slate-900 transition group-hover:text-cyan-700">
                {d.name}
              </h3>

              <p className="mt-2 text-sm font-medium text-slate-500">
                {d.specialization}
              </p>

              <div className="my-5 border-t border-slate-100" />

              <div className="mb-6 flex items-center justify-between">
                <span className="text-sm text-slate-500">
                  Consultation Fee
                </span>

                <span className="text-lg font-bold text-cyan-800">
                  ₹{d.fee}
                </span>
              </div>

              {/* View Slots */}
              <Link
                to={`/doctors/${d.id}`}
                className="mt-auto flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#087e9f] to-[#086a91] text-sm font-semibold text-white shadow-md shadow-cyan-800/10 transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                View Slots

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
              </Link>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
