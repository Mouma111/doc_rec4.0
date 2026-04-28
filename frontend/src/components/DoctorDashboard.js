import React, { useState, useEffect } from "react";

const DoctorDashboard = () => {
  const [schedules, setSchedules] = useState([]);
  const [appointments, setAppointments] = useState([]);

  const token = localStorage.getItem("token");

  const fetchSchedules = async () => {
    const res = await fetch("http://127.0.0.1:8003/my-schedules", {
      headers: { Authorization: `Bearer ${token}` }
    });
    setSchedules(await res.json());
  };

  const fetchAppointments = async () => {
    const res = await fetch("http://127.0.0.1:8003/doctor-appointments", {
      headers: { Authorization: `Bearer ${token}` }
    });
    setAppointments(await res.json());
  };

  useEffect(() => {
    fetchSchedules();
    fetchAppointments();
  }, []);

  const addSchedule = async () => {
    const date = prompt("Enter date (YYYY-MM-DD)");
    const time = prompt("Enter time (e.g. 7PM-9PM)");
    const max = prompt("Max patients");

    await fetch("http://127.0.0.1:8003/add-schedule", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        date,
        time,
        max_patients: parseInt(max)
      })
    });

    fetchSchedules();
  };

  const deleteSchedule = async (id) => {
    await fetch(`http://127.0.0.1:8003/delete-schedule/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` }
    });

    fetchSchedules();
  };

  return (
    <div>
      <h2>Doctor Dashboard</h2>

      <button onClick={addSchedule}>Add Schedule</button>

      <h3>My Schedules</h3>
      {schedules.map(s => (
        <div key={s.id}>
          {s.date} | {s.time} | booked: {s.booked}/{s.max_patients}
          <button onClick={() => deleteSchedule(s.id)}>Delete</button>
        </div>
      ))}

      <h3>Appointments</h3>
      {appointments.map(a => (
        <div key={a.id}>
          Appointment ID: {a.id}
        </div>
      ))}
    </div>
  );
};

export default DoctorDashboard;