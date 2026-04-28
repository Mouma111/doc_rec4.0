const API_URL = "http://127.0.0.1:8003";

// 🔐 Helper to attach JWT token
const getAuthHeaders = () => {
  const token = localStorage.getItem("token");

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
};

// ================= USER =================

// Get recommended doctors (no auth needed)
export const getDoctors = async (disease, city) => {
  const res = await fetch(
    `${API_URL}/recommend/?disease=${disease}&city=${city}`
  );
  return res.json();
};

// ================= AUTH =================

// Login
export const login = async (username, password) => {
  const res = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  return res.json();
};

// ================= ADMIN =================

// Get all doctors
export const getAllDoctors = async () => {
  const res = await fetch(`${API_URL}/doctors/`);
  return res.json();
};

// Add doctor
export const addDoctor = async (doctorData) => {
  const res = await fetch(`${API_URL}/add-doctor/`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(doctorData),
  });

  return res.json();
};

// Delete doctor
export const deleteDoctor = async (doctorId) => {
  const res = await fetch(`${API_URL}/delete-doctor/${doctorId}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });

  return res.json();
};

// Update doctor
export const updateDoctor = async (doctorId, doctorData) => {
  const res = await fetch(`${API_URL}/update-doctor/${doctorId}`, {
    method: "PUT",
    headers: getAuthHeaders(),
    body: JSON.stringify(doctorData),
  });

  return res.json();
};