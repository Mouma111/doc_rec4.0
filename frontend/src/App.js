import React, { useState, useEffect } from "react";
import LandingPage from "./components/LandingPage";
import Signup from "./components/Signup";
import Login from "./components/Login";
import AdminPanel from "./components/AdminPanel";
import DoctorDashboard from "./components/DoctorDashboard";
import PatientDashboard from "./components/PatientDashboard";

function App() {
  const [page, setPage] = useState("landing");
  const [role, setRole] = useState(null);

  useEffect(() => {
    const savedRole = localStorage.getItem("role");
    if (savedRole) setRole(savedRole);
  }, []);

  const handleLogin = (role) => {
    setRole(role);
  };

  const logout = () => {
    localStorage.clear();
    setRole(null);
    setPage("landing");
  };

  if (!role) {
    if (page === "landing") return <LandingPage setPage={setPage} />;
    if (page === "signup") return <Signup setPage={setPage} />;
    if (page === "login") return <Login onLogin={handleLogin} />;
  }

  return (
    <div>
      <button onClick={logout}>Logout</button>

      {role === "admin" && <AdminPanel />}
      {role === "doctor" && <DoctorDashboard />}
      {role === "patient" && <PatientDashboard />}
    </div>
  );
}

export default App;