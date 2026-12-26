import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Register from "./pages/Register";
import DoctorList from "./pages/patient/DoctorList";
import DoctorSlots from "./pages/patient/DoctorSlots";
import MyAppointments from "./pages/patient/MyAppointments";
import ManageSlots from "./pages/doctor/ManageSlots";
import Appointments from "./pages/doctor/Appointments";
import AddDoctor from "./pages/admin/AddDoctor";

const links = {
  PATIENT: [["/appointments", "My Appointments"]],
  DOCTOR: [["/doctor/slots", "My Slots"], ["/doctor/appointments", "Appointments"]],
  ADMIN: [["/admin/add-doctor", "Add Doctor"]],
};

function Navbar() {
  const { user, logout } = useAuth();

  return (
  
<nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#073b63] shadow-lg shadow-slate-900/10">
  <div className="mx-auto flex min-h-[76px] max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-3 lg:px-8">

    {/* Logo */}
    <Link to="/" className="flex items-center gap-3 no-underline">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#087e9f]">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          className="!h-6 !w-6"
        >
          <path d="M12 5v14M5 12h14" />
        </svg>
      </div>

      <div>
        <h1 className="text-xl font-bold tracking-tight text-white">
          Clinic
        </h1>
        <p className="text-[10px] tracking-[2px] text-cyan-200">
          HEALTHCARE PORTAL
        </p>
      </div>
    </Link>

    {/* Navigation Links */}
    <div className="flex flex-wrap items-center gap-2 sm:gap-4">

      <Link
        to="/"
        className="rounded-lg px-3 py-2 text-sm font-medium text-blue-100 transition hover:bg-white/10 hover:text-white"
      >
        Doctors
      </Link>

      {links[user?.role]?.map(([to, label]) => (
        <Link
          key={to}
          to={to}
          className="rounded-lg px-3 py-2 text-sm font-medium text-blue-100 transition hover:bg-white/10 hover:text-white"
        >
          {label}
        </Link>
      ))}

      {user ? (
        <div className="flex items-center gap-3 border-l border-white/20 pl-3">

          <div className="hidden text-right sm:block">
            <p className="text-sm font-semibold text-white">
              {user.name}
            </p>
            <p className="text-xs text-cyan-200">
              {user.role}
            </p>
          </div>

          <button
            onClick={logout}
            className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-[#075985] transition hover:bg-cyan-100"
          >
            Logout
          </button>
        </div>
      ) : (
        <Link
          to="/login"
          className="rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#075985] no-underline transition hover:bg-cyan-100"
        >
          Login
        </Link>
      )}

    </div>
  </div>
</nav>

  );
}

const only = (role, page) => <ProtectedRoute role={role}>{page}</ProtectedRoute>;

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <main className="w-full max-w-none p-0">
          <Routes>
            <Route path="/" element={<DoctorList />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/doctors/:id" element={only("PATIENT", <DoctorSlots />)} />
            <Route path="/appointments" element={only("PATIENT", <MyAppointments />)} />
            <Route path="/doctor/slots" element={only("DOCTOR", <ManageSlots />)} />
            <Route path="/doctor/appointments" element={only("DOCTOR", <Appointments />)} />
            <Route path="/admin/add-doctor" element={only("ADMIN", <AddDoctor />)} />
          </Routes>
        </main>
      </BrowserRouter>
    </AuthProvider>
  );
}