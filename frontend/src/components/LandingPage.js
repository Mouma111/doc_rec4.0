import React from "react";

const LandingPage = ({ setPage }) => {
  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Doctor Appointment System</h1>

      <button onClick={() => setPage("login")}>Login</button>
      <br /><br />

      <button onClick={() => setPage("signup")}>Signup</button>
    </div>
  );
};

export default LandingPage;