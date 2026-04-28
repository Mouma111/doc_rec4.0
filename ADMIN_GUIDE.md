# Doctor Recommendation System - Admin Guide

## What Was Added

### Backend Updates
- **New Endpoint**: `GET /doctors/` - Fetches all doctors for admin panel

### Frontend Components
1. **AdminPanel.js** - Main admin interface that manages all doctor operations
2. **DoctorForm.js** - Form for adding and editing doctors
3. **DoctorList.js** - Table displaying all doctors with edit/delete actions

### Updated Files
- **App.js** - Added navigation between user search and admin panel
- **App.css** - Complete styling for admin panel, forms, and tables
- **api.js** - Added admin API functions (add, delete, update, getAllDoctors)

---

## How to Use the Admin Panel

### Access Admin Panel
1. Click the **"Admin Panel"** button in the top-right navigation bar

### Add a New Doctor
1. Click **"+ Add New Doctor"** button
2. Fill in all fields:
   - **Name**: Doctor's full name
   - **Specialization**: Medical specialty (e.g., Dermatologist)
   - **Diseases**: Comma-separated list of diseases they treat (e.g., acne, eczema, psoriasis)
   - **City**: Select from Kolkata, Delhi, Mumbai, Bangalore
   - **Experience**: Years of experience (number)
   - **Rating**: Doctor's rating (0-5 scale)
3. Click **"Add Doctor"** button

### Edit a Doctor
1. In the doctor list, click **"Edit"** button next to the doctor
2. Modify the fields as needed
3. Click **"Update Doctor"** button

### Delete a Doctor
1. In the doctor list, click **"Delete"** button next to the doctor
2. Confirm the deletion in the popup

### View All Doctors
- The admin panel displays a table with all doctors currently in the system
- Sort and manage from this centralized view

---

## Doctor Data Structure

Each doctor has the following fields:
```json
{
  "id": "auto-generated UUID",
  "name": "Doctor's full name",
  "specialization": "Medical specialty",
  "diseases": ["disease1", "disease2", "disease3"],
  "city": "City name",
  "experience": 10,
  "rating": 4.5
}
```

---

## API Endpoints Reference

### User Endpoints
- `GET /recommend/?disease=<disease>&city=<city>` - Get doctor recommendations

### Admin Endpoints
- `GET /doctors/` - Get all doctors
- `POST /add-doctor/` - Add a new doctor
- `PUT /update-doctor/{doctor_id}` - Update doctor details
- `DELETE /delete-doctor/{doctor_id}` - Delete a doctor

---

## How It Works

1. **Navigation Bar**: Switch between "Search Doctors" (user mode) and "Admin Panel" modes
2. **Admin Mode**: 
   - View all doctors in a table
   - Add new doctors with the form
   - Edit existing doctors
   - Delete doctors with confirmation
3. **User Mode**: Search for doctors by disease and city preference

---

## Database
All doctor data is stored in `/backend/data/doctors.json`
- Automatically updated when admins add, edit, or delete doctors
- Each doctor gets a unique UUID when created

