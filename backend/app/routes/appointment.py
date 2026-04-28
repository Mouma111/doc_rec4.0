from fastapi import APIRouter, Depends
from app.utils.appointment_handler import load_appointments, save_appointments
from app.utils.schedule_handler import load_schedules, save_schedules
from app.utils.auth import patient_only, doctor_only
import uuid

router = APIRouter()

@router.post("/book")
def book(data: dict, user=Depends(patient_only)):
    schedules = load_schedules()

    for s in schedules:
        if s["id"] == data["schedule_id"]:
            if s["booked"] >= s["max_patients"]:
                return {"error": "Fully booked"}

            s["booked"] += 1

    save_schedules(schedules)

    appointments = load_appointments()
    appointments.append({
        "id": str(uuid.uuid4()),
        "patient_id": user["sub"],
        "doctor_id": data["doctor_id"],
        "schedule_id": data["schedule_id"]
    })

    save_appointments(appointments)

    return {"message": "Booked"}

@router.get("/my-appointments")
def my_appointments(user=Depends(patient_only)):
    data = load_appointments()
    return [a for a in data if a["patient_id"] == user["sub"]]

@router.get("/doctor-appointments")
def doctor_appointments(user=Depends(doctor_only)):
    data = load_appointments()
    return [a for a in data if a["doctor_id"] == user["sub"]]