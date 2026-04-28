import React, { useState } from "react";

const Signup = ({ setPage }) => {
  const [form, setForm] = useState({
    username: "",
    password: "",
    role: "patient"
  });

  const handleSubmit = async () => {
    const res = await fetch("http://127.0.0.1:8003/signup", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify(form)
    });

    const data = await res.json();

    if (data.error) {
      alert(data.error);
    } else {
      alert("Signup successful!");
      setPage("login");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Signup</h2>

      <input placeholder="Username" onChange={e=>setForm({...form, username:e.target.value})}/>
      <br />

      <input type="password" placeholder="Password" onChange={e=>setForm({...form, password:e.target.value})}/>
      <br />

      <select onChange={e=>setForm({...form, role:e.target.value})}>
        <option value="patient">Patient</option>
        <option value="doctor">Doctor</option>
        <option value="admin">Admin</option>
      </select>

      <br /><br />

      <button onClick={handleSubmit}>Signup</button>
      <br /><br />

      <button onClick={() => setPage("login")}>Go to Login</button>
    </div>
  );
};

export default Signup;