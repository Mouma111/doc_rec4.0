# Doctor routes
from fastapi import APIRouter
from app.utils.file_handler import load_data, save_data
from app.utils.auth import admin_only
from fastapi import Depends
from app.config import VALID_CITIES
import uuid

router = APIRouter()

@router.get("/doctors/")
def get_all_doctors():
    data = load_data()
    return data


@router.post("/add-doctor/")
def add_doctor(doctor: dict, user=Depends(admin_only)):
    
    if doctor["city"].lower() not in VALID_CITIES:
        return {"error": "Invalid city", "allowed": VALID_CITIES}

    data = load_data()
    
    # Allow admin to manually set doctor ID, or auto-generate if not provided
    if "id" not in doctor or not doctor["id"]:
        doctor["id"] = str(uuid.uuid4())
    
    # Check if doctor ID already exists
    if any(doc["id"] == doctor["id"] for doc in data):
        return {"error": "Doctor with this ID already exists"}

    data.append(doctor)
    save_data(data)

    return {"message": "Doctor added", "doctor": doctor}


@router.delete("/delete-doctor/{doctor_id}")
def delete_doctor(doctor_id: str, user=Depends(admin_only)):
    data = load_data()
    data = [doc for doc in data if doc["id"] != doctor_id]

    save_data(data)
    return {"message": "Doctor deleted"}


@router.put("/update-doctor/{doctor_id}")
def update_doctor(doctor_id: str, updated_data: dict, user=Depends(admin_only)):
    data = load_data()

    if "city" in updated_data:
        if updated_data["city"].lower() not in VALID_CITIES:
            return {"error": "Invalid city", "allowed": VALID_CITIES}

    for doc in data:
        if doc["id"] == doctor_id:
            doc.update(updated_data)

    save_data(data)
    return {"message": "Doctor updated"}