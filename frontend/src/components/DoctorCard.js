// DoctorCard component
import React from "react";

const DoctorCard = ({ doc }) => {
  return (
    <div className="card">
      <h3>{doc.name}</h3>
      <p>Experience: {doc.experience} years</p>
      <p>Rating: ⭐ {doc.rating}</p>
      <p>City: {doc.city}</p>
    </div>
  );
};

export default DoctorCard;