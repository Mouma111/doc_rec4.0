from fastapi import APIRouter, Depends
from app.utils.schedule_handler import load_schedules, save_schedules
from app.utils.auth import doctor_only
import uuid

router = APIRouter()

@router.post("/add-schedule")
def add_schedule(data: dict, user=Depends(doctor_only)):
    schedules = load_schedules()

    data["id"] = str(uuid.uuid4())
    data["doctor_id"] = user["sub"]
    data["booked"] = 0

    schedules.append(data)
    save_schedules(schedules)

    return {"message": "Schedule added"}

@router.get("/my-schedules")
def my_schedules(user=Depends(doctor_only)):
    schedules = load_schedules()
    return [s for s in schedules if s["doctor_id"] == user["sub"]]

@router.delete("/delete-schedule/{id}")
def delete_schedule(id: str, user=Depends(doctor_only)):
    schedules = load_schedules()
    schedules = [s for s in schedules if s["id"] != id]
    save_schedules(schedules)

    return {"message": "Deleted"}

@router.get("/doctor-schedules/{doctor_id}")
def doctor_schedules(doctor_id: str):
    schedules = load_schedules()
    return [s for s in schedules if s["doctor_id"] == doctor_id]