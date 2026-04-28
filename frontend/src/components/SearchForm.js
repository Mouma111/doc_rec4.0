// SearchForm component
import React, { useState } from "react";

const SearchForm = ({ onSearch }) => {
  const [disease, setDisease] = useState("");
  const [city, setCity] = useState("Kolkata");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(disease, city);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter disease"
        value={disease}
        onChange={(e) => setDisease(e.target.value)}
      />

      <select value={city} onChange={(e) => setCity(e.target.value)}>
        <option>Kolkata</option>
        <option>Delhi</option>
        <option>Mumbai</option>
        <option>Bangalore</option>
      </select>

      <button type="submit">Search</button>
    </form>
  );
};

export default SearchForm;