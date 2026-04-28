import React, { useState, useEffect } from "react";
import DoctorForm from "./DoctorForm";
import DoctorList from "./DoctorList";
import { getAllDoctors, deleteDoctor } from "../services/api";

const AdminPanel = () => {
  const [doctors, setDoctors] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      setLoading(true);
      const data = await getAllDoctors();
      setDoctors(data);
    } catch (error) {
      alert("Error fetching doctors: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddNew = () => {
    setSelectedDoctor(null);
    setShowForm(true);
  };

  const handleEdit = (doctor) => {
    setSelectedDoctor(doctor);
    setShowForm(true);
  };

  const handleDelete = async (doctorId) => {
    try {
      const result = await deleteDoctor(doctorId);
      if (!result.error) {
        alert("Doctor deleted successfully!");
        fetchDoctors();
      } else {
        alert("Error: " + result.error);
      }
    } catch (error) {
      alert("Error deleting doctor: " + error.message);
    }
  };

  const handleFormSubmit = () => {
    setShowForm(false);
    setSelectedDoctor(null);
    fetchDoctors();
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setSelectedDoctor(null);
  };

  return (
    <div className="admin-panel">
      <div className="admin-header">
        <h1>Admin Panel - Doctor Management</h1>
      </div>

      {loading ? (
        <p className="loading">Loading doctors...</p>
      ) : (
        <>
          {showForm ? (
            <DoctorForm
              doctor={selectedDoctor}
              onSubmit={handleFormSubmit}
              onCancel={handleFormCancel}
            />
          ) : (
            <>
              <div className="add-button-container">
                <button onClick={handleAddNew} className="btn-add-new">
                  + Add New Doctor
                </button>
              </div>
              <DoctorList
                doctors={doctors}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            </>
          )}
        </>
      )}
    </div>
  );
};

export default AdminPanel;
