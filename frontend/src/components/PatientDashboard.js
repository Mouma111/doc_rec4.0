import React, { useState } from "react";
import SearchForm from "./SearchForm";
import DoctorCard from "./DoctorCard";

const PatientDashboard = () => {
  const [doctors, setDoctors] = useState([]);
  const [schedules, setSchedules] = useState({});
  const token = localStorage.getItem("token");

  const handleSearch = async (disease, city) => {
    const res = await fetch(
      `http://127.0.0.1:8003/recommend/?disease=${disease}&city=${city}`
    );
    const data = await res.json();
    setDoctors(data);
  };

  // 🔹 Fetch schedules for a doctor
  const getSchedules = async (doctorId) => {
    const res = await fetch(
      `http://127.0.0.1:8003/doctor-schedules/${doctorId}`
    );
    const data = await res.json();

    setSchedules((prev) => ({
      ...prev,
      [doctorId]: data
    }));
  };

  // 🔹 Book directly
  const book = async (doctorId, scheduleId) => {
    const res = await fetch("http://127.0.0.1:8003/book", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        doctor_id: doctorId,
        schedule_id: scheduleId
      })
    });

    const data = await res.json();
    alert(data.message || data.error);
  };

  return (
    <div>
      <h2>Patient Dashboard</h2>

      <SearchForm onSearch={handleSearch} />

      {doctors.map((doc) => (
        <div key={doc.id} style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
          <DoctorCard doc={doc} />

          {/* Button to load schedules */}
          <button onClick={() => getSchedules(doc.id)}>
            View Slots
          </button>

          {/* Show schedules */}
          {schedules[doc.id]?.map((s) => (
            <div key={s.id}>
              🕒 {s.date} | {s.time}  
              ({s.booked}/{s.max_patients})

              {s.booked >= s.max_patients ? (
                <span style={{ color: "red" }}> Fully Booked</span>
              ) : (
                <button onClick={() => book(doc.id, s.id)}>
                  Book
                </button>
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default PatientDashboard;