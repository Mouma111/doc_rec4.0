import React from "react";

const DoctorList = ({ doctors, onEdit, onDelete }) => {
  return (
    <div className="doctor-list-container">
      <h2>Doctor List</h2>
      {doctors.length === 0 ? (
        <p>No doctors found.</p>
      ) : (
        <table className="doctor-table">
          <thead>
            <tr>
              <th>Doctor ID</th>
              <th>Name</th>
              <th>Specialization</th>
              <th>Diseases</th>
              <th>City</th>
              <th>Experience</th>
              <th>Rating</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {doctors.map((doctor) => (
              <tr key={doctor.id}>
                <td><code>{doctor.id}</code></td>
                <td>{doctor.name}</td>
                <td>{doctor.specialization}</td>
                <td>{doctor.diseases.join(", ")}</td>
                <td>{doctor.city}</td>
                <td>{doctor.experience} years</td>
                <td>⭐ {doctor.rating}</td>
                <td>
                  <button
                    onClick={() => onEdit(doctor)}
                    className="btn-edit"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => {
                      if (window.confirm(`Delete ${doctor.name}?`)) {
                        onDelete(doctor.id);
                      }
                    }}
                    className="btn-delete"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default DoctorList;
