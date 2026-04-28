import React, { useState, useEffect } from "react";
import { addDoctor, updateDoctor } from "../services/api";

const DoctorForm = ({ doctor, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    name: "",
    specialization: "",
    diseases: "",
    city: "Kolkata",
    experience: "",
    rating: "",
    id: "",
  });

  const cities = ["Kolkata", "Delhi", "Mumbai", "Bangalore"];

  useEffect(() => {
    if (doctor) {
      setFormData({
        ...doctor,
        diseases: doctor.diseases.join(", "),
      });
    }
  }, [doctor]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === "experience" || name === "rating" ? parseFloat(value) : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const submitData = {
      ...formData,
      diseases: formData.diseases.split(",").map((d) => d.trim().toLowerCase()),
    };

    try {
      if (doctor && doctor.id) {
        // Update doctor
        const result = await updateDoctor(doctor.id, submitData);
        if (!result.error) {
          alert("Doctor updated successfully!");
          onSubmit();
        } else {
          alert("Error: " + result.error);
        }
      } else {
        // Add new doctor
        const result = await addDoctor(submitData);
        if (!result.error) {
          alert("Doctor added successfully!");
          setFormData({
            name: "",
            specialization: "",
            diseases: "",
            city: "Kolkata",
            experience: "",
            rating: "",
            id: "",
          });
          onSubmit();
        } else {
          alert("Error: " + result.error);
        }
      }
    } catch (error) {
      alert("Error submitting form: " + error.message);
    }
  };

  return (
    <div className="form-container">
      <h2>{doctor && doctor.id ? "Edit Doctor" : "Add New Doctor"}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Dr. Name"
          />
        </div>

        {!doctor && (
          <div className="form-group">
            <label>Doctor ID (Optional - auto-generated if left empty):</label>
            <input
              type="text"
              name="id"
              value={formData.id}
              onChange={handleChange}
              placeholder="Leave empty for auto-generated ID or paste user ID"
            />
          </div>
        )}

        <div className="form-group">
          <label>Specialization:</label>
          <input
            type="text"
            name="specialization"
            value={formData.specialization}
            onChange={handleChange}
            required
            placeholder="e.g., Dermatologist"
          />
        </div>

        <div className="form-group">
          <label>Diseases (comma-separated):</label>
          <input
            type="text"
            name="diseases"
            value={formData.diseases}
            onChange={handleChange}
            required
            placeholder="e.g., acne, eczema, psoriasis"
          />
        </div>

        <div className="form-group">
          <label>City:</label>
          <select name="city" value={formData.city} onChange={handleChange}>
            {cities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Experience (years):</label>
          <input
            type="number"
            name="experience"
            value={formData.experience}
            onChange={handleChange}
            required
            min="0"
            step="1"
          />
        </div>

        <div className="form-group">
          <label>Rating:</label>
          <input
            type="number"
            name="rating"
            value={formData.rating}
            onChange={handleChange}
            required
            min="0"
            max="5"
            step="0.1"
          />
        </div>

        <div className="form-buttons">
          <button type="submit" className="btn-submit">
            {doctor && doctor.id ? "Update" : "Add"} Doctor
          </button>
          <button type="button" onClick={onCancel} className="btn-cancel">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default DoctorForm;
